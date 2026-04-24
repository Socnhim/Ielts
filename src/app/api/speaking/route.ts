import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { transcript, part, topic } = body;

  if (!transcript) {
    return NextResponse.json({ error: 'Transcript is required' }, { status: 400 });
  }

  const wordCount = transcript.trim().split(/\s+/).length;

  // In production, this would use Speech-to-Text API + LLM for evaluation
  const fluencyScore = Math.min(9, Math.max(4, 5 + (wordCount / 100) * 1.5));
  const rounded = Math.round(fluencyScore * 2) / 2;

  return NextResponse.json({
    bandScore: rounded,
    fluency: rounded,
    pronunciation: Math.min(9, rounded + 0.5),
    lexical: Math.max(4, rounded - 0.5),
    grammar: rounded,
    feedback: `Your response for ${part} on the topic "${topic}" demonstrates ${wordCount > 80 ? 'good' : 'limited'} fluency. ${wordCount > 80 ? 'You maintained a steady flow of speech.' : 'Try to speak more to demonstrate your language ability.'} Consider using more varied vocabulary and complex sentence structures.`,
    transcript,
    duration: Math.round(wordCount * 0.4),
  });
}
