import { NextRequest, NextResponse } from 'next/server';
import { searchSchools } from '@/lib/college-api';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const q = searchParams.get('q') ?? '';
  const lat = searchParams.get('lat') ? parseFloat(searchParams.get('lat')!) : undefined;
  const lng = searchParams.get('lng') ? parseFloat(searchParams.get('lng')!) : undefined;
  const radius = searchParams.get('radius') ? parseFloat(searchParams.get('radius')!) : undefined;

  if (!q) return NextResponse.json({ error: 'q is required' }, { status: 400 });

  try {
    const schools = await searchSchools(q, lat, lng, radius);
    return NextResponse.json(schools);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to search schools' }, { status: 500 });
  }
}
