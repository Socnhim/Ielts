'use client';

import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, RotateCcw, ChevronRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import BandScore from '@/components/ui/BandScore';
import { SPEAKING_TOPICS } from '@/lib/mock-data';
import { cn, formatTime } from '@/lib/utils';

type SpeakingPhase = 'select' | 'prepare' | 'record' | 'results';
type PartType = 'PART_1' | 'PART_2' | 'PART_3';

const SAMPLE_FEEDBACK = {
  bandScore: 6.5,
  fluency: 6.5,
  pronunciation: 7.0,
  lexical: 6.0,
  grammar: 6.5,
  feedback: 'Good fluency with some hesitation. Pronunciation is generally clear with natural intonation. Consider using more varied vocabulary and complex sentence structures.',
  transcript: 'Well, I think reading is very important for everyone because it helps you to learn new things and it also improves your vocabulary. In my country, many people prefer to read online now because of technology...',
};

export default function SpeakingPage() {
  const [selectedPart, setSelectedPart] = useState<PartType>('PART_1');
  const [phase, setPhase] = useState<SpeakingPhase>('select');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [prepTime, setPrepTime] = useState(60);
  const [selectedTopic, setSelectedTopic] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const maxTime = selectedPart === 'PART_1' ? 300 : selectedPart === 'PART_2' ? 120 : 300;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startPreparation = () => {
    setPhase('prepare');
    setPrepTime(60);
    timerRef.current = setInterval(() => {
      setPrepTime((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setPhase('record');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    timerRef.current = setInterval(() => {
      setRecordingTime((prev) => {
        if (prev >= maxTime) {
          stopRecording();
          return prev;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setShowResult(true);
    setPhase('results');
  };

  const resetAll = () => {
    setPhase('select');
    setIsRecording(false);
    setRecordingTime(0);
    setShowResult(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const topics = SPEAKING_TOPICS[selectedPart];
  const currentTopic = topics[selectedTopic];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI Speaking Room</h1>
        <p className="mt-1 text-sm text-gray-500">Practice IELTS Speaking with real-time AI feedback</p>
      </div>

      {/* Part Selector */}
      <div className="flex gap-3">
        {(['PART_1', 'PART_2', 'PART_3'] as const).map((part) => (
          <button
            key={part}
            onClick={() => { setSelectedPart(part); resetAll(); }}
            className={cn(
              'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
              selectedPart === part
                ? 'bg-emerald-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            )}
          >
            {part.replace('_', ' ')} - {part === 'PART_1' ? 'Introduction' : part === 'PART_2' ? 'Cue Card' : 'Discussion'}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: Topic & Recording */}
        <div className="space-y-4">
          {phase === 'select' && (
            <>
              <Card className="p-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Select Topic</h3>
                <div className="space-y-2">
                  {topics.map((topic, idx) => (
                    <button
                      key={topic.id || idx}
                      onClick={() => setSelectedTopic(idx)}
                      className={cn(
                        'w-full rounded-lg border p-3 text-left text-sm transition-colors',
                        selectedTopic === idx
                          ? 'border-emerald-300 bg-emerald-50'
                          : 'border-gray-200 hover:border-gray-300'
                      )}
                    >
                      {'topic' in topic ? topic.topic : ''}
                    </button>
                  ))}
                </div>
              </Card>

              {/* Topic Details */}
              <Card className="p-4 bg-emerald-50 border-emerald-200">
                <h3 className="text-sm font-semibold text-emerald-900 mb-2">
                  {'topic' in currentTopic ? currentTopic.topic : ''}
                </h3>
                {'questions' in currentTopic && (
                  <ul className="space-y-2">
                    {currentTopic.questions.map((q, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-emerald-800">
                        <span className="font-medium text-emerald-600">{idx + 1}.</span>
                        {q}
                      </li>
                    ))}
                  </ul>
                )}
                {'description' in currentTopic && (
                  <p className="text-sm text-emerald-800 whitespace-pre-line">{currentTopic.description}</p>
                )}
              </Card>

              <Button
                onClick={selectedPart === 'PART_2' ? startPreparation : () => setPhase('record')}
                className="w-full gap-2 bg-emerald-600 hover:bg-emerald-700"
                size="lg"
              >
                {selectedPart === 'PART_2' ? 'Start Preparation' : 'Start Speaking'}
                <ChevronRight size={18} />
              </Button>
            </>
          )}

          {phase === 'prepare' && (
            <Card className="p-8 text-center">
              <h3 className="text-lg font-semibold text-gray-900">Preparation Time</h3>
              <p className="mt-2 text-sm text-gray-500">Take notes and organize your thoughts</p>
              <div className="mt-6">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-amber-50 border-4 border-amber-200">
                  <span className="text-3xl font-bold text-amber-700">{prepTime}</span>
                </div>
                <p className="mt-2 text-sm text-amber-600">seconds remaining</p>
              </div>
              <Button
                onClick={() => {
                  if (timerRef.current) clearInterval(timerRef.current);
                  setPhase('record');
                }}
                className="mt-6 bg-emerald-600 hover:bg-emerald-700"
              >
                Skip to Recording
              </Button>
            </Card>
          )}

          {phase === 'record' && (
            <Card className="p-8 text-center">
              <div className={cn(
                'mx-auto flex h-32 w-32 items-center justify-center rounded-full transition-all',
                isRecording
                  ? 'bg-red-50 border-4 border-red-300 animate-pulse'
                  : 'bg-emerald-50 border-4 border-emerald-200'
              )}>
                {isRecording ? (
                  <MicOff size={48} className="text-red-500" />
                ) : (
                  <Mic size={48} className="text-emerald-500" />
                )}
              </div>

              <p className="mt-4 text-3xl font-bold text-gray-900 font-mono">
                {formatTime(recordingTime)}
              </p>
              <p className="text-sm text-gray-500">/ {formatTime(maxTime)}</p>

              <div className="mt-6 flex gap-3 justify-center">
                {!isRecording ? (
                  <Button
                    onClick={startRecording}
                    size="lg"
                    className="gap-2 bg-emerald-600 hover:bg-emerald-700"
                  >
                    <Mic size={18} /> Start Recording
                  </Button>
                ) : (
                  <Button
                    onClick={stopRecording}
                    size="lg"
                    variant="danger"
                    className="gap-2"
                  >
                    <MicOff size={18} /> Stop Recording
                  </Button>
                )}
                <Button variant="outline" onClick={resetAll}>
                  <RotateCcw size={16} />
                </Button>
              </div>
            </Card>
          )}

          {phase === 'results' && (
            <Card className="p-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Transcript</h3>
              <div className="rounded-lg bg-gray-50 p-4 text-sm text-gray-700 leading-relaxed">
                {SAMPLE_FEEDBACK.transcript}
              </div>
              <Button variant="outline" onClick={resetAll} className="mt-4 w-full">
                <RotateCcw size={16} className="mr-2" /> Practice Again
              </Button>
            </Card>
          )}
        </div>

        {/* Right: Results */}
        <div className="space-y-4">
          {showResult ? (
            <>
              <Card className="p-6 text-center">
                <BandScore band={SAMPLE_FEEDBACK.bandScore} size="xl" label="Overall Band Score" />
                <div className="mt-6 grid grid-cols-4 gap-3">
                  {[
                    { label: 'Fluency', score: SAMPLE_FEEDBACK.fluency },
                    { label: 'Pronunciation', score: SAMPLE_FEEDBACK.pronunciation },
                    { label: 'Lexical', score: SAMPLE_FEEDBACK.lexical },
                    { label: 'Grammar', score: SAMPLE_FEEDBACK.grammar },
                  ].map((c) => (
                    <div key={c.label} className="text-center">
                      <BandScore band={c.score} size="sm" />
                      <p className="mt-1 text-xs text-gray-500">{c.label}</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">AI Feedback</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{SAMPLE_FEEDBACK.feedback}</p>
              </Card>
            </>
          ) : (
            <Card className="p-8 text-center">
              <Mic size={48} className="mx-auto text-gray-300" />
              <h3 className="mt-4 text-lg font-semibold text-gray-400">Speaking Feedback</h3>
              <p className="mt-2 text-sm text-gray-400">
                Select a topic and record your response to get AI feedback
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
