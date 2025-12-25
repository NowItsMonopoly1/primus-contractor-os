export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { userId, companyName } = await request.json();

    if (!userId || !companyName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create company
    const company = await prisma.company.create({
      data: {
        name: companyName,
      },
    });

    // Link user to company as admin
    await prisma.companyUser.create({
      data: {
        userId,
        companyId: company.id,
        role: 'admin',
      },
    });

    return NextResponse.json({ company }, { status: 201 });
  } catch (error) {
    console.error('Company creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create company' },
      { status: 500 }
    );
  }
}
