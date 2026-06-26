import { NextRequest, NextResponse } from 'next/server';
import { getSchoolById } from '@/lib/college-api';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const school = await getSchoolById(id);
    if (!school) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(school);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to fetch school' }, { status: 500 });
  }
}
