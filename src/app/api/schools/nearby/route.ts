import { NextRequest, NextResponse } from 'next/server';
import { getNearbySchools } from '@/lib/college-api';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const lat = parseFloat(searchParams.get('lat') ?? '');
  const lng = parseFloat(searchParams.get('lng') ?? '');
  const radius = parseFloat(searchParams.get('radius') ?? '50');

  if (isNaN(lat) || isNaN(lng)) {
    return NextResponse.json({ error: 'lat and lng are required' }, { status: 400 });
  }

  try {
    const schools = await getNearbySchools(lat, lng, radius);
    return NextResponse.json(schools);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to fetch schools' }, { status: 500 });
  }
}
