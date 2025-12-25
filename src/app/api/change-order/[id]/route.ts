export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { id } = await params;

    const changeOrder = await prisma.changeOrder.findFirst({
      where: {
        id,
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
    });

    if (!changeOrder) {
      return NextResponse.json(
        { error: 'Change order not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ changeOrder });
  } catch (error) {
    console.error('Fetch change order error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch change order' },
      { status: 500 }
    );
  }
}
