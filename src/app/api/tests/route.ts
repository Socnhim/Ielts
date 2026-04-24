import { NextResponse } from 'next/server';
import { MOCK_TESTS } from '@/lib/mock-data';

export async function GET() {
  return NextResponse.json({
    tests: MOCK_TESTS.map((t) => ({
      id: t.id,
      title: t.title,
      type: t.type,
      difficulty: t.difficulty,
      duration: t.duration,
      questionCount: t.sections.reduce((a, s) => a + s.questions.length, 0),
      isFree: true,
    })),
  });
}
