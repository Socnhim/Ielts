'use client';

import { useState } from 'react';
import {
  PenTool, RotateCcw, Sparkles,
  Loader2, FileText,
} from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import BandScore from '@/components/ui/BandScore';
import { WRITING_PROMPTS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

interface WritingResult {
  bandScore: number;
  taskResponse: number;
  coherence: number;
  lexical: number;
  grammar: number;
  feedback: string;
  corrections: string[];
  rewrite: string;
}

const SAMPLE_RESULT: WritingResult = {
  bandScore: 6.5,
  taskResponse: 6.5,
  coherence: 6.0,
  lexical: 7.0,
  grammar: 6.5,
  feedback: `Your essay demonstrates a clear position with relevant main ideas, though some could be more fully developed. The overall organization is logical, but transitions between paragraphs could be smoother. You show a good range of vocabulary with some less common items, though there are occasional inaccuracies. Grammar is generally well-controlled with a mix of simple and complex structures.`,
  corrections: [
    'Line 2: "alot" → "a lot" (spelling)',
    'Line 5: "which it can leads" → "which can lead" (grammar)',
    'Line 8: Consider replacing "good" with "beneficial" or "advantageous" (lexical resource)',
  ],
  rewrite: `It is widely acknowledged that crime rates represent a significant challenge in contemporary society. While some advocate for longer prison sentences as the primary deterrent, others contend that alternative approaches may prove more effective. This essay will examine both perspectives before presenting my own viewpoint...`,
};

export default function WritingLabPage() {
  const [taskType, setTaskType] = useState<'TASK_1' | 'TASK_2'>('TASK_2');
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);
  const [essay, setEssay] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<WritingResult | null>(null);
  const [activeTab, setActiveTab] = useState<'feedback' | 'corrections' | 'rewrite'>('feedback');

  const prompts = WRITING_PROMPTS[taskType];
  const wordCount = essay.trim() ? essay.trim().split(/\s+/).length : 0;
  const minWords = taskType === 'TASK_1' ? 150 : 250;

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setResult(SAMPLE_RESULT);
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleReset = () => {
    setEssay('');
    setResult(null);
    setSelectedPrompt(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI Writing Lab</h1>
        <p className="mt-1 text-sm text-gray-500">Submit your essay for instant AI-powered band score evaluation</p>
      </div>

      {/* Task Type Selector */}
      <div className="flex gap-3">
        {(['TASK_1', 'TASK_2'] as const).map((type) => (
          <button
            key={type}
            onClick={() => { setTaskType(type); setSelectedPrompt(null); setResult(null); }}
            className={cn(
              'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
              taskType === type
                ? 'bg-purple-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            )}
          >
            {type === 'TASK_1' ? 'Task 1 (Report)' : 'Task 2 (Essay)'}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: Writing Area */}
        <div className="space-y-4">
          {/* Prompt Selection */}
          <Card className="p-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Select a Prompt</h3>
            <div className="space-y-2">
              {prompts.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPrompt(p.id)}
                  className={cn(
                    'w-full rounded-lg border p-3 text-left text-sm transition-colors',
                    selectedPrompt === p.id
                      ? 'border-purple-300 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  )}
                >
                  {p.prompt.slice(0, 120)}...
                </button>
              ))}
            </div>
          </Card>

          {/* Selected Prompt */}
          {selectedPrompt && (
            <Card className="p-4 bg-purple-50 border-purple-200">
              <div className="flex items-start gap-2">
                <FileText size={18} className="text-purple-600 mt-0.5 shrink-0" />
                <p className="text-sm text-purple-900">
                  {prompts.find((p) => p.id === selectedPrompt)?.prompt}
                </p>
              </div>
              <p className="mt-2 text-xs text-purple-600">
                Write at least {minWords} words. You should spend about {taskType === 'TASK_1' ? '20' : '40'} minutes on this task.
              </p>
            </Card>
          )}

          {/* Essay Input */}
          <Card className="p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-gray-900">Your Essay</h3>
              <span className={cn(
                'text-xs font-medium',
                wordCount >= minWords ? 'text-emerald-600' : 'text-gray-500'
              )}>
                {wordCount} / {minWords}+ words
              </span>
            </div>
            <textarea
              value={essay}
              onChange={(e) => setEssay(e.target.value)}
              placeholder={`Write your ${taskType === 'TASK_1' ? 'report' : 'essay'} here...`}
              className="w-full h-80 rounded-lg border border-gray-200 p-4 text-sm focus:border-purple-300 focus:outline-none focus:ring-1 focus:ring-purple-300 resize-none"
            />
            <div className="mt-3 flex gap-2">
              <Button
                onClick={handleAnalyze}
                disabled={wordCount < 50 || isAnalyzing || !selectedPrompt}
                className="flex-1 gap-2 bg-purple-600 hover:bg-purple-700"
              >
                {isAnalyzing ? (
                  <><Loader2 size={16} className="animate-spin" /> Analyzing...</>
                ) : (
                  <><Sparkles size={16} /> Get AI Feedback</>
                )}
              </Button>
              <Button variant="outline" onClick={handleReset}>
                <RotateCcw size={16} />
              </Button>
            </div>
          </Card>
        </div>

        {/* Right: Results */}
        <div className="space-y-4">
          {result ? (
            <>
              {/* Band Score Overview */}
              <Card className="p-6 text-center">
                <BandScore band={result.bandScore} size="xl" label="Overall Band Score" />
                <div className="mt-6 grid grid-cols-4 gap-3">
                  {[
                    { label: 'Task Response', score: result.taskResponse },
                    { label: 'Coherence', score: result.coherence },
                    { label: 'Lexical', score: result.lexical },
                    { label: 'Grammar', score: result.grammar },
                  ].map((criterion) => (
                    <div key={criterion.label} className="text-center">
                      <BandScore band={criterion.score} size="sm" />
                      <p className="mt-1 text-xs text-gray-500">{criterion.label}</p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Tabs */}
              <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
                {(['feedback', 'corrections', 'rewrite'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      'flex-1 rounded-md py-2 text-sm font-medium transition-colors',
                      activeTab === tab
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-500 hover:text-gray-700'
                    )}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              <Card className="p-4">
                {activeTab === 'feedback' && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Detailed Feedback</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{result.feedback}</p>
                  </div>
                )}
                {activeTab === 'corrections' && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Corrections & Suggestions</h3>
                    <div className="space-y-2">
                      {result.corrections.map((correction, idx) => (
                        <div key={idx} className="flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-sm">
                          <AlertIcon className="mt-0.5 shrink-0 text-amber-500" />
                          <span className="text-amber-900">{correction}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {activeTab === 'rewrite' && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Band 7+ Rewrite</h3>
                    <p className="text-xs text-gray-500 mb-3">Here&apos;s how your essay could be improved to achieve Band 7+:</p>
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900 leading-relaxed">
                      {result.rewrite}
                    </div>
                  </div>
                )}
              </Card>
            </>
          ) : (
            <Card className="p-8 text-center">
              <PenTool size={48} className="mx-auto text-gray-300" />
              <h3 className="mt-4 text-lg font-semibold text-gray-400">AI Feedback</h3>
              <p className="mt-2 text-sm text-gray-400">
                Select a prompt, write your essay, and click &ldquo;Get AI Feedback&rdquo; to receive detailed analysis
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function AlertIcon({ className }: { className?: string }) {
  return (
    <svg className={cn('h-4 w-4', className)} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.834-1.964-.834-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
    </svg>
  );
}
