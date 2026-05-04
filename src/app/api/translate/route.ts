import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, targetLanguage } = body;

    // TODO: Integrate with translation API (Google Translate, Azure, etc.)
    // For now, return a mock translation
    const translations: Record<string, string> = {
      'hello': 'xin chào',
      'thank you': 'cảm ơn bạn',
      'how much': 'bao nhiêu tiền',
      'where is the bathroom': 'nhà vệ sinh ở đâu',
      'delicious': 'ngon',
      'water': 'nước',
      'food': 'thức ăn',
      'help': 'giúp tôi'
    };

    const translatedText = translations[text.toLowerCase()] || 'Translation not found';

    return NextResponse.json({
      original: text,
      translated: translatedText,
      targetLanguage: targetLanguage,
      confidence: 0.95
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Translation failed' },
      { status: 500 }
    );
  }
}
