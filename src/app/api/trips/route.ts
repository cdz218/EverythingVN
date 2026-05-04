import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { budget, duration } = body;

    // TODO: Implement AI itinerary generation
    // For now, return a mock itinerary
    const itinerary = {
      id: 'trip_' + Date.now(),
      title: 'Your Vietnam Adventure',
      duration: duration || 7,
      budget: budget || 'moderate',
      days: [
        {
          day: 1,
          title: 'Arrival in Hanoi',
          activities: [
            { time: '14:00', activity: 'Arrive at Noi Bai Airport', location: 'Hanoi' },
            { time: '16:00', activity: 'Check into hotel', location: 'Old Quarter' },
            { time: '19:00', activity: 'Dinner at local restaurant', location: 'Hang Buom Street' }
          ]
        },
        {
          day: 2,
          title: 'Hanoi Old Quarter & History',
          activities: [
            { time: '08:00', activity: 'Visit Hoan Kiem Lake', location: 'Lake area' },
            { time: '10:00', activity: 'Explore Temple of Literature', location: 'Ba Dinh' },
            { time: '13:00', activity: 'Lunch break', location: 'Local café' },
            { time: '14:00', activity: 'Walk through Old Quarter', location: 'Old Quarter' }
          ]
        }
      ],
      aiNotes: `Based on your interests in history and local culture, I've curated experiences that showcase authentic Vietnam.`
    };

    return NextResponse.json(itinerary);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate itinerary' },
      { status: 500 }
    );
  }
}
