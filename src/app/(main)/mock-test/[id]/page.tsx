'use client';

import { useState, useEffect, useCallback, use } from 'react';
import { useRouter } from 'next/navigation';
import {
  Clock, Flag, ChevronLeft, ChevronRight, AlertTriangle,
  Eye, CheckCircle, XCircle, BookOpen
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import BandScore from '@/components/ui/BandScore';
import Modal from '@/components/ui/Modal';
import { useStore } from '@/store/useStore';
import { MOCK_READING_TEST } from '@/lib/mock-data';
import { formatTime, cn } from '@/lib/utils';

type TestPhase = 'intro' | 'testing' | 'review' | 'results';

export default function MockTestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: _id } = use(params);
  const router = useRouter();
  const { currentAnswers, flaggedQuestions, setAnswer, toggleFlag, clearTestState } = useStore();

  const test = MOCK_READING_TEST;
  const section = test.sections[0];
  const questions = section?.questions || [];

  const [phase, setPhase] = useState<TestPhase>('intro');
  const [timeLeft, setTimeLeft] = useState(section?.duration || 1200);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [tabSwitches, setTabSwitches] = useState(0);
  const [showTabWarning, setShowTabWarning] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [_highlightedText, _setHighlightedText] = useState('');

  // Timer
  useEffect(() => {
    if (phase !== 'testing') return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase('results');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  // Tab switching detection
  useEffect(() => {
    if (phase !== 'testing') return;
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitches((prev) => prev + 1);
        setShowTabWarning(true);
        setTimeout(() => setShowTabWarning(false), 3000);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [phase]);

  const handleStartTest = useCallback(() => {
    clearTestState();
    setPhase('testing');
  }, [clearTestState]);

  const handleSubmit = () => {
    setPhase('results');
    setShowSubmitModal(false);
  };

  const answeredCount = Object.keys(currentAnswers).length;
  const totalQuestions = questions.length;
  const score = questions.reduce((acc, q) => {
    if (currentAnswers[q.id] === q.correctAnswer) return acc + 1;
    return acc;
  }, 0);
  const bandScore = Math.min(9, Math.max(1, Math.round((score / Math.max(totalQuestions, 1)) * 9 * 2) / 2));

  // Intro screen
  if (phase === 'intro') {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <Card className="p-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
            <BookOpen size={32} className="text-indigo-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">{test.title}</h1>
          <p className="mt-2 text-gray-500">British Council Standard Mock Test</p>

          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="rounded-lg bg-gray-50 p-3">
              <p className="text-2xl font-bold text-gray-900">{totalQuestions}</p>
              <p className="text-xs text-gray-500">Questions</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-3">
              <p className="text-2xl font-bold text-gray-900">{Math.floor((section?.duration || 0) / 60)}</p>
              <p className="text-xs text-gray-500">Minutes</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-3">
              <p className="text-2xl font-bold text-gray-900">1</p>
              <p className="text-xs text-gray-500">Section</p>
            </div>
          </div>

          <div className="mt-6 rounded-lg bg-amber-50 border border-amber-200 p-4 text-left">
            <h3 className="text-sm font-semibold text-amber-800">Test Rules</h3>
            <ul className="mt-2 space-y-1 text-sm text-amber-700">
              <li>• Do not switch tabs during the test</li>
              <li>• Timer cannot be paused once started</li>
              <li>• Answers are auto-saved</li>
              <li>• You can flag questions for review</li>
              <li>• You can highlight text in the passage</li>
            </ul>
          </div>

          <Button onClick={handleStartTest} size="lg" className="mt-8 w-full gap-2">
            Start Test <ChevronRight size={18} />
          </Button>
        </Card>
      </div>
    );
  }

  // Results screen
  if (phase === 'results') {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Test Complete!</h1>
          <p className="mt-2 text-gray-500">{test.title}</p>

          <div className="mt-8">
            <BandScore band={bandScore} size="xl" label="Estimated Band Score" />
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="rounded-lg bg-emerald-50 p-4">
              <p className="text-2xl font-bold text-emerald-700">{score}</p>
              <p className="text-xs text-gray-600">Correct</p>
            </div>
            <div className="rounded-lg bg-red-50 p-4">
              <p className="text-2xl font-bold text-red-700">{totalQuestions - score}</p>
              <p className="text-xs text-gray-600">Incorrect</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-2xl font-bold text-gray-700">{totalQuestions - answeredCount}</p>
              <p className="text-xs text-gray-600">Unanswered</p>
            </div>
          </div>

          {tabSwitches > 0 && (
            <div className="mt-4 rounded-lg bg-amber-50 border border-amber-200 p-3">
              <p className="text-sm text-amber-700">
                <AlertTriangle size={14} className="inline mr-1" />
                Tab switches detected: {tabSwitches}
              </p>
            </div>
          )}

          <div className="mt-6 flex gap-3 justify-center">
            <Button variant="outline" onClick={() => setPhase('review')}>
              <Eye size={16} className="mr-2" /> Review Answers
            </Button>
            <Button onClick={() => router.push('/mock-test')}>
              Back to Tests
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Review screen
  if (phase === 'review') {
    return (
      <div className="mx-auto max-w-4xl space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Answer Review</h1>
          <Button variant="outline" onClick={() => setPhase('results')}>
            Back to Results
          </Button>
        </div>

        {questions.map((q, idx) => {
          const userAnswer = currentAnswers[q.id];
          const isCorrect = userAnswer === q.correctAnswer;
          return (
            <Card key={q.id} className="p-4">
              <div className="flex items-start gap-3">
                <div className={cn(
                  'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white',
                  !userAnswer ? 'bg-gray-400' : isCorrect ? 'bg-emerald-500' : 'bg-red-500'
                )}>
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{q.text}</p>
                  <div className="mt-2 space-y-1 text-sm">
                    <p className="text-gray-600">
                      Your answer: <span className={isCorrect ? 'text-emerald-600 font-medium' : 'text-red-600 font-medium'}>
                        {userAnswer || 'Not answered'}
                      </span>
                      {isCorrect ? <CheckCircle size={14} className="inline ml-1 text-emerald-500" /> :
                       <XCircle size={14} className="inline ml-1 text-red-500" />}
                    </p>
                    {!isCorrect && (
                      <p className="text-emerald-600">
                        Correct answer: <span className="font-medium">{q.correctAnswer}</span>
                      </p>
                    )}
                    {q.explanation && (
                      <p className="mt-1 text-gray-500 italic">{q.explanation}</p>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    );
  }

  // Testing phase - BC-style interface
  const currentQ = questions[currentQuestion];

  return (
    <div className="-m-6">
      {/* Top bar - BC style */}
      <div className="sticky top-16 z-20 flex items-center justify-between bg-gray-800 px-4 py-3 text-white">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium">{test.title}</span>
          <Badge variant="info">{section.title}</Badge>
        </div>
        <div className="flex items-center gap-4">
          <div className={cn(
            'flex items-center gap-2 rounded-lg px-3 py-1.5 font-mono text-sm font-bold',
            timeLeft < 300 ? 'bg-red-600 timer-warning' : timeLeft < 600 ? 'bg-amber-600' : 'bg-gray-700'
          )}>
            <Clock size={16} />
            {formatTime(timeLeft)}
          </div>
          <Button
            variant="danger"
            size="sm"
            onClick={() => setShowSubmitModal(true)}
          >
            Submit Test
          </Button>
        </div>
      </div>

      {/* Tab switch warning */}
      {showTabWarning && (
        <div className="fixed top-32 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-red-600 px-6 py-3 text-white shadow-lg">
          <div className="flex items-center gap-2">
            <AlertTriangle size={18} />
            <span className="text-sm font-medium">Tab switch detected! ({tabSwitches} total)</span>
          </div>
        </div>
      )}

      {/* Main content - side by side */}
      <div className="grid h-[calc(100vh-128px)] grid-cols-1 lg:grid-cols-2">
        {/* Left - Passage */}
        <div className="overflow-y-auto border-r border-gray-200 bg-white p-6 passage-text">
          <div
            className="prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: section.passage || '' }}
          />
        </div>

        {/* Right - Questions */}
        <div className="flex flex-col bg-gray-50">
          <div className="flex-1 overflow-y-auto p-6">
            {currentQ && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-900">
                    Question {currentQuestion + 1} of {totalQuestions}
                  </h3>
                  <button
                    onClick={() => toggleFlag(currentQ.id)}
                    className={cn(
                      'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                      flaggedQuestions.has(currentQ.id)
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    )}
                  >
                    <Flag size={14} />
                    {flaggedQuestions.has(currentQ.id) ? 'Flagged' : 'Flag'}
                  </button>
                </div>

                <Card className="p-5">
                  <p className="text-sm font-medium text-gray-900">{currentQ.text}</p>
                  <Badge className="mt-2">{currentQ.type.replace(/_/g, ' ')}</Badge>

                  <div className="mt-4 space-y-2">
                    {currentQ.options.length > 0 ? (
                      currentQ.options.map((option) => (
                        <button
                          key={option}
                          onClick={() => setAnswer(currentQ.id, option)}
                          className={cn(
                            'flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm transition-colors',
                            currentAnswers[currentQ.id] === option
                              ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                          )}
                        >
                          <div className={cn(
                            'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2',
                            currentAnswers[currentQ.id] === option
                              ? 'border-indigo-500 bg-indigo-500'
                              : 'border-gray-300'
                          )}>
                            {currentAnswers[currentQ.id] === option && (
                              <div className="h-2 w-2 rounded-full bg-white" />
                            )}
                          </div>
                          {option}
                        </button>
                      ))
                    ) : (
                      <input
                        type="text"
                        value={currentAnswers[currentQ.id] || ''}
                        onChange={(e) => setAnswer(currentQ.id, e.target.value)}
                        placeholder="Type your answer here..."
                        className="w-full rounded-lg border border-gray-200 p-3 text-sm focus:border-indigo-300 focus:outline-none focus:ring-1 focus:ring-indigo-300"
                      />
                    )}
                  </div>
                </Card>
              </div>
            )}
          </div>

          {/* Question navigator */}
          <div className="border-t border-gray-200 bg-white p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {questions.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestion(idx)}
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-md text-xs font-medium transition-colors',
                    idx === currentQuestion ? 'bg-indigo-600 text-white' :
                    currentAnswers[q.id] ? 'bg-emerald-100 text-emerald-700 border border-emerald-300' :
                    flaggedQuestions.has(q.id) ? 'bg-amber-100 text-amber-700 border border-amber-300' :
                    'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  )}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
              <span>{answeredCount}/{totalQuestions} answered</span>
              <span>{flaggedQuestions.size} flagged</span>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                disabled={currentQuestion === 0}
                onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
              >
                <ChevronLeft size={16} className="mr-1" /> Previous
              </Button>
              <Button
                className="flex-1"
                disabled={currentQuestion === totalQuestions - 1}
                onClick={() => setCurrentQuestion((prev) => Math.min(totalQuestions - 1, prev + 1))}
              >
                Next <ChevronRight size={16} className="ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Submit confirmation modal */}
      <Modal
        isOpen={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
        title="Submit Test?"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Are you sure you want to submit? You have answered {answeredCount} out of {totalQuestions} questions.
          </p>
          {answeredCount < totalQuestions && (
            <div className="rounded-lg bg-amber-50 border border-amber-200 p-3">
              <p className="text-sm text-amber-700">
                <AlertTriangle size={14} className="inline mr-1" />
                You have {totalQuestions - answeredCount} unanswered questions.
              </p>
            </div>
          )}
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setShowSubmitModal(false)}>
              Continue Test
            </Button>
            <Button onClick={handleSubmit}>
              Submit Test
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
