export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { companyId, jobName, projectId, description } = await request.json();

    if (!companyId || !jobName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create job
    const job = await prisma.job.create({
      data: {
        companyId,
        name: jobName,
        projectId: projectId || null,
        description: description || null,
        status: 'active',
      },
    });

    return NextResponse.json({ job }, { status: 201 });
  } catch (error) {
    console.error('Job creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create job' },
      { status: 500 }
    );
  }
}
