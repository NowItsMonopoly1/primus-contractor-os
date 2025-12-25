import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { notes, jobId } = await request.json();

    if (!notes || !jobId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Verify user has access to this job
    const job = await prisma.job.findFirst({
      where: {
        id: jobId,
        company: {
          users: {
            some: {
              userId: session.user.id,
            },
          },
        },
      },
    });

    if (!job) {
      return NextResponse.json(
        { error: 'Job not found or access denied' },
        { status: 404 }
      );
    }

    // Call MCP to generate draft
    const mcpRes = await fetch('http://localhost:8080/change-order-draft', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        notes,
        projectId: job.projectId,
      }),
    });

    if (!mcpRes.ok) {
      throw new Error('MCP draft generation failed');
    }

    const mcpData = await mcpRes.json();
    const draft = mcpData.actions[0].draft;

    // Save draft to database
    const changeOrder = await prisma.changeOrder.create({
      data: {
        jobId,
        userId: session.user.id,
        type: 'CHANGE_ORDER_DRAFT',
        status: 'DRAFT',
        summary: draft.payload.summary,
        lineItems: JSON.stringify(draft.payload.line_items),
        originalNotes: draft.payload.original_notes,
      },
      include: {
        job: {
          select: {
            id: true,
            name: true,
            projectId: true,
            companyId: true,
            company: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json({ changeOrder }, { status: 201 });
  } catch (error) {
    console.error('Draft creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create draft' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const jobId = searchParams.get('jobId');

    if (!jobId) {
      return NextResponse.json(
        { error: 'jobId is required' },
        { status: 400 }
      );
    }

    // Fetch drafts for this job
    const changeOrders = await prisma.changeOrder.findMany({
      where: {
        jobId,
        job: {
          company: {
            users: {
              some: {
                userId: session.user.id,
              },
            },
          },
        },
      },
      include: {
        job: {
          select: {
            id: true,
            name: true,
            projectId: true,
            companyId: true,
            company: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({ changeOrders });
  } catch (error) {
    console.error('Fetch drafts error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch drafts' },
      { status: 500 }
    );
  }
}
