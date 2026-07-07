import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Work from '@/lib/models/Work';

export async function GET(request) {
  try {
    await connectDB();
    const works = await Work.find().sort({ date: -1 });
    
    return NextResponse.json(works);
  } catch (error) {
    console.error('Error fetching works:', error);
    return NextResponse.json({ error: 'Failed to fetch works' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const authHeader = request.headers.get('Authorization');
    if (authHeader !== `Bearer ${process.env.ADMIN_API_KEY}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const body = await request.json();
    
    const work = new Work(body);
    await work.save();

    // Trigger revalidation
    await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/revalidate`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.REVALIDATE_SECRET}`,
      },
    });

    return NextResponse.json(work, { status: 201 });
  } catch (error) {
    console.error('Error creating work:', error);
    return NextResponse.json({ error: 'Failed to create work' }, { status: 500 });
  }
}
