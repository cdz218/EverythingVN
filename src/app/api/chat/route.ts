import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, userId } = body;

    // TODO: Integrate with AI model (GPT, Claude, etc.)
    // For now, return a mock AI response
    const responses: Record<string, string> = {
      'hello': 'Hello! I\'m your AI travel companion for Vietnam. How can I help you today?',
      'weather': 'Vietnam has tropical weather. Hanoi is warm year-round (18-38°C). Best time to visit is October to April.',
      'food': 'Vietnamese cuisine is amazing! You must try pho, banh mi, and fresh spring rolls. Each region has unique dishes.',
      'culture': 'Vietnam has a rich cultural heritage. Visit temples, museums, and connect with locals to learn about traditions.',
      'budget': 'Vietnam is very affordable! Budget travelers can eat well for $5-10/day, stay in hostels for $5-15/night.',
    };

    const defaultResponse = 'That\'s a great question! Vietnam is an incredible destination. Can you be more specific about what you\'d like to know?';
    const response = responses[message.toLowerCase()] || defaultResponse;

    return NextResponse.json({
      reply: response,
      userId: userId,
      timestamp: new Date().toISOString(),
      aiModel: 'EverythingVietnam-v1'
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'AI response failed' },
      { status: 500 }
    );
  }
}
