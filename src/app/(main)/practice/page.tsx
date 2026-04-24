'use client';

import { useState } from 'react';
import {
  BookOpen, Clock, CheckCircle, XCircle,
  ChevronRight,
} from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

interface PracticeQuestion {
  id: string;
  skill: string;
  type: string;
  difficulty: string;
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'pq1',
    skill: 'Reading',
    type: 'TRUE_FALSE_NOT_GIVEN',
    difficulty: 'Band 5-6',
    text: 'The author suggests that renewable energy sources are completely sufficient to replace fossil fuels within the next decade.',
    options: ['TRUE', 'FALSE', 'NOT GIVEN'],
    correctAnswer: 'NOT GIVEN',
    explanation: 'The passage discusses renewable energy growth but does not make claims about complete replacement within a specific timeframe.',
  },
  {
    id: 'pq2',
    skill: 'Reading',
    type: 'MCQ',
    difficulty: 'Band 6-7',
    text: 'What is the main purpose of the third paragraph?',
    options: [
      'To provide statistical evidence',
      'To present a contrasting viewpoint',
      'To summarize previous research',
      'To introduce a new concept',
    ],
    correctAnswer: 'To present a contrasting viewpoint',
    explanation: 'The third paragraph begins with "However" and presents opposing arguments to the main thesis.',
  },
  {
    id: 'pq3',
    skill: 'Listening',
    type: 'SENTENCE_COMPLETION',
    difficulty: 'Band 5-6',
    text: 'The speaker mentions that the university library opens at ____ on weekdays.',
    options: [],
    correctAnswer: '8:30 AM',
    explanation: 'The speaker clearly states "The library opens at half past eight on weekdays".',
  },
  {
    id: 'pq4',
    skill: 'Reading',
    type: 'MATCHING_HEADINGS',
    difficulty: 'Band 7-8',
    text: 'Match the following heading to Paragraph C: The paragraph discusses the economic implications of climate change policies on developing nations.',
    options: [
      'Environmental Policy Challenges',
      'Economic Impact on Emerging Economies',
      'Global Temperature Projections',
      'Technological Solutions',
    ],
    correctAnswer: 'Economic Impact on Emerging Economies',
    explanation: 'The heading best captures the essence of discussing economic implications on developing nations.',
  },
  {
    id: 'pq5',
    skill: 'Reading',
    type: 'TRUE_FALSE_NOT_GIVEN',
    difficulty: 'Band 6-7',
    text: 'According to the passage, the population of urban areas has doubled in the last 50 years.',
    options: ['TRUE', 'FALSE', 'NOT GIVEN'],
    correctAnswer: 'TRUE',
    explanation: 'The passage explicitly states that urban population has doubled over the past five decades.',
  },
];

const skillFilters = ['All', 'Reading', 'Listening', 'Writing', 'Speaking'];


export default function PracticePage() {
  const [activeSkill, setActiveSkill] = useState('All');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});
  const [timedMode, setTimedMode] = useState(false);

  const filteredQuestions = PRACTICE_QUESTIONS.filter((q) => {
    if (activeSkill === 'All') return true;
    return q.skill === activeSkill;
  });

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const toggleExplanation = (questionId: string) => {
    setShowExplanation((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const currentQ = filteredQuestions[currentIdx];
  const totalCorrect = filteredQuestions.filter((q) => answers[q.id] === q.correctAnswer).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Practice Questions</h1>
          <p className="mt-1 text-sm text-gray-500">1000+ questions across all IELTS skills</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="info">{filteredQuestions.length} questions</Badge>
          <Badge variant="success">{totalCorrect} correct</Badge>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {skillFilters.map((filter) => (
          <button
            key={filter}
            onClick={() => { setActiveSkill(filter); setCurrentIdx(0); }}
            className={cn(
              'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
              activeSkill === filter
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Mode toggle */}
      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={timedMode}
            onChange={(e) => setTimedMode(e.target.checked)}
            className="rounded border-gray-300"
          />
          <Clock size={14} />
          Timed Mode
        </label>
      </div>

      {/* Questions */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Question list */}
        <div className="space-y-2 lg:col-span-1">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Questions</h3>
          {filteredQuestions.map((q, idx) => {
            const answered = answers[q.id] !== undefined;
            const correct = answers[q.id] === q.correctAnswer;
            return (
              <button
                key={q.id}
                onClick={() => setCurrentIdx(idx)}
                className={cn(
                  'w-full rounded-lg border p-3 text-left text-sm transition-colors',
                  idx === currentIdx ? 'border-indigo-300 bg-indigo-50' : 'border-gray-200 hover:bg-gray-50'
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">Q{idx + 1}</span>
                  <div className="flex items-center gap-2">
                    <Badge>{q.skill}</Badge>
                    {answered && (
                      correct ? <CheckCircle size={14} className="text-emerald-500" /> :
                      <XCircle size={14} className="text-red-500" />
                    )}
                  </div>
                </div>
                <p className="mt-1 text-xs text-gray-500 truncate">{q.text}</p>
              </button>
            );
          })}
        </div>

        {/* Current question */}
        <div className="lg:col-span-2">
          {currentQ ? (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-2">
                  <Badge>{currentQ.skill}</Badge>
                  <Badge variant="info">{currentQ.type.replace(/_/g, ' ')}</Badge>
                  <Badge variant="warning">{currentQ.difficulty}</Badge>
                </div>
                <span className="text-sm text-gray-500">
                  Q{currentIdx + 1}/{filteredQuestions.length}
                </span>
              </div>

              <p className="text-sm font-medium text-gray-900 mb-4">{currentQ.text}</p>

              {currentQ.options.length > 0 ? (
                <div className="space-y-2">
                  {currentQ.options.map((option) => {
                    const isSelected = answers[currentQ.id] === option;
                    const hasAnswered = answers[currentQ.id] !== undefined;
                    const isCorrect = option === currentQ.correctAnswer;
                    return (
                      <button
                        key={option}
                        onClick={() => handleAnswer(currentQ.id, option)}
                        disabled={hasAnswered}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm transition-colors',
                          hasAnswered && isCorrect ? 'border-emerald-500 bg-emerald-50' :
                          hasAnswered && isSelected && !isCorrect ? 'border-red-500 bg-red-50' :
                          isSelected ? 'border-indigo-500 bg-indigo-50' :
                          'border-gray-200 hover:border-gray-300'
                        )}
                      >
                        <span className="flex-1">{option}</span>
                        {hasAnswered && isCorrect && <CheckCircle size={16} className="text-emerald-500" />}
                        {hasAnswered && isSelected && !isCorrect && <XCircle size={16} className="text-red-500" />}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type your answer..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.currentTarget.value) {
                        handleAnswer(currentQ.id, e.currentTarget.value);
                      }
                    }}
                    disabled={answers[currentQ.id] !== undefined}
                    className="flex-1 rounded-lg border border-gray-200 p-3 text-sm focus:border-indigo-300 focus:outline-none"
                  />
                  <Button
                    size="sm"
                    disabled={answers[currentQ.id] !== undefined}
                    onClick={(e) => {
                      const input = (e.currentTarget.previousElementSibling as HTMLInputElement);
                      if (input?.value) handleAnswer(currentQ.id, input.value);
                    }}
                  >
                    Submit
                  </Button>
                </div>
              )}

              {answers[currentQ.id] !== undefined && (
                <div className="mt-4">
                  <button
                    onClick={() => toggleExplanation(currentQ.id)}
                    className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    {showExplanation[currentQ.id] ? 'Hide' : 'Show'} Explanation
                  </button>
                  {showExplanation[currentQ.id] && (
                    <div className="mt-2 rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm text-blue-900">
                      {currentQ.explanation}
                    </div>
                  )}
                </div>
              )}

              {/* Navigation */}
              <div className="mt-6 flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((prev) => prev - 1)}
                >
                  Previous
                </Button>
                <Button
                  className="flex-1"
                  disabled={currentIdx === filteredQuestions.length - 1}
                  onClick={() => setCurrentIdx((prev) => prev + 1)}
                >
                  Next <ChevronRight size={16} className="ml-1" />
                </Button>
              </div>
            </Card>
          ) : (
            <Card className="p-8 text-center">
              <BookOpen size={48} className="mx-auto text-gray-300" />
              <p className="mt-4 text-gray-500">No questions available for this filter</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
