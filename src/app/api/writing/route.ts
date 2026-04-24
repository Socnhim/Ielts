import { NextRequest, NextResponse } from 'next/server';

const WRITING_RUBRIC = `You are an IELTS Writing examiner. Evaluate the following essay based on the official IELTS Writing Band Descriptors:

1. Task Response (TR): How well the candidate addresses the task
2. Coherence and Cohesion (CC): Organization and logical flow
3. Lexical Resource (LR): Range and accuracy of vocabulary
4. Grammatical Range and Accuracy (GRA): Variety and accuracy of grammar

For each criterion, provide a band score from 0-9 in 0.5 increments.
Also provide:
- Detailed feedback explaining strengths and weaknesses
- Specific grammar and vocabulary corrections
- A rewritten version targeting Band 7+

Respond in JSON format:
{
  "bandScore": number,
  "taskResponse": number,
  "coherence": number,
  "lexical": number,
  "grammar": number,
  "feedback": "string",
  "corrections": ["string"],
  "rewrite": "string"
}`;

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { essay, taskType } = body;

  if (!essay || !taskType) {
    return NextResponse.json({ error: 'Essay and task type are required' }, { status: 400 });
  }

  const wordCount = essay.trim().split(/\s+/).length;
  const minWords = taskType === 'TASK_1' ? 150 : 250;

  if (wordCount < 50) {
    return NextResponse.json({ error: 'Essay is too short for evaluation' }, { status: 400 });
  }

  // In production, this would call OpenAI/Gemini API
  // For now, return a simulated response
  const bandScore = Math.min(9, Math.max(4, 5 + (wordCount / minWords) * 1.5));
  const rounded = Math.round(bandScore * 2) / 2;

  return NextResponse.json({
    bandScore: rounded,
    taskResponse: rounded,
    coherence: Math.max(4, rounded - 0.5),
    lexical: Math.min(9, rounded + 0.5),
    grammar: rounded,
    feedback: `Your essay contains ${wordCount} words. ${wordCount < minWords ? `This is below the minimum requirement of ${minWords} words, which will affect your Task Response score.` : 'Good length.'} The essay demonstrates a clear position with relevant ideas. Consider improving cohesion between paragraphs and using a wider range of vocabulary.`,
    corrections: [
      'Consider varying your sentence structures for a higher GRA score',
      'Use more academic vocabulary and collocations',
      'Ensure each paragraph has a clear topic sentence',
    ],
    rewrite: 'A Band 7+ rewrite would be generated here using AI in production.',
    rubricUsed: WRITING_RUBRIC,
  });
}
