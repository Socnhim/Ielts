'use client';

import {
  TrendingUp, Target, Clock,
  BookOpen, PenTool, Mic, FileText
} from 'lucide-react';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';
import { MOCK_DASHBOARD_STATS } from '@/lib/mock-data';
import { formatBand, getBandColor } from '@/lib/utils';

const questionTypeAccuracy = [
  { type: 'MCQ', correct: 45, total: 60, pct: 75 },
  { type: 'T/F/NG', correct: 32, total: 50, pct: 64 },
  { type: 'Matching', correct: 18, total: 30, pct: 60 },
  { type: 'Completion', correct: 22, total: 35, pct: 63 },
  { type: 'Short Answer', correct: 15, total: 25, pct: 60 },
];

const weeklyHistory = [
  { week: 'W1', listening: 5.5, reading: 5.0, writing: 5.0, speaking: 5.0 },
  { week: 'W2', listening: 5.5, reading: 5.5, writing: 5.0, speaking: 5.5 },
  { week: 'W3', listening: 6.0, reading: 5.5, writing: 5.5, speaking: 5.5 },
  { week: 'W4', listening: 6.0, reading: 6.0, writing: 5.5, speaking: 6.0 },
  { week: 'W5', listening: 6.5, reading: 6.0, writing: 6.0, speaking: 6.0 },
  { week: 'W6', listening: 6.5, reading: 6.0, writing: 6.0, speaking: 6.0 },
  { week: 'W7', listening: 7.0, reading: 6.5, writing: 6.0, speaking: 6.5 },
  { week: 'W8', listening: 7.0, reading: 6.5, writing: 6.0, speaking: 6.5 },
];

export default function AnalyticsPage() {
  const stats = MOCK_DASHBOARD_STATS;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="mt-1 text-sm text-gray-500">Detailed performance insights and progress tracking</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-indigo-50 p-2">
              <Target size={20} className="text-indigo-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{formatBand(stats.overallBand)}</p>
              <p className="text-xs text-gray-500">Overall Band</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-emerald-50 p-2">
              <TrendingUp size={20} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">+0.5</p>
              <p className="text-xs text-gray-500">Improvement</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2">
              <FileText size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.testsCompleted}</p>
              <p className="text-xs text-gray-500">Tests Completed</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-amber-50 p-2">
              <Clock size={20} className="text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">42h</p>
              <p className="text-xs text-gray-500">Study Time</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Band Progression Chart */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Band Progression</h2>
          <div className="space-y-4">
            {weeklyHistory.map((week) => (
              <div key={week.week} className="flex items-center gap-3">
                <span className="w-8 text-xs text-gray-500 font-medium">{week.week}</span>
                <div className="flex-1 flex gap-1">
                  {[
                    { label: 'L', value: week.listening, color: 'bg-blue-500' },
                    { label: 'R', value: week.reading, color: 'bg-emerald-500' },
                    { label: 'W', value: week.writing, color: 'bg-purple-500' },
                    { label: 'S', value: week.speaking, color: 'bg-amber-500' },
                  ].map((skill) => (
                    <div key={skill.label} className="flex-1" title={`${skill.label}: ${skill.value}`}>
                      <div className="h-6 rounded bg-gray-100 relative overflow-hidden">
                        <div
                          className={`h-full rounded ${skill.color} transition-all duration-500`}
                          style={{ width: `${(skill.value / 9) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-center gap-4">
            {[
              { label: 'Listening', color: 'bg-blue-500' },
              { label: 'Reading', color: 'bg-emerald-500' },
              { label: 'Writing', color: 'bg-purple-500' },
              { label: 'Speaking', color: 'bg-amber-500' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-1.5 text-xs text-gray-600">
                <div className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                {item.label}
              </div>
            ))}
          </div>
        </Card>

        {/* Skill Breakdown */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Skill Breakdown</h2>
          <div className="space-y-4">
            {[
              { skill: 'Listening', band: 7.0, icon: BookOpen, color: 'blue' as const },
              { skill: 'Reading', band: 6.5, icon: FileText, color: 'emerald' as const },
              { skill: 'Writing', band: 6.0, icon: PenTool, color: 'amber' as const },
              { skill: 'Speaking', band: 6.5, icon: Mic, color: 'indigo' as const },
            ].map((s) => (
              <div key={s.skill} className="flex items-center gap-4">
                <div className={`rounded-lg p-2 bg-${s.color}-50`}>
                  <s.icon size={18} className={`text-${s.color}-600`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900">{s.skill}</span>
                    <span className={`text-sm font-bold ${getBandColor(s.band)}`}>{formatBand(s.band)}</span>
                  </div>
                  <ProgressBar value={s.band} max={9} color={s.color} size="sm" />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Question Type Accuracy */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Accuracy by Question Type</h2>
          <div className="space-y-3">
            {questionTypeAccuracy.map((item) => (
              <div key={item.type}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700">{item.type}</span>
                  <span className="text-sm font-medium text-gray-900">
                    {item.correct}/{item.total} ({item.pct}%)
                  </span>
                </div>
                <ProgressBar
                  value={item.pct}
                  max={100}
                  color={item.pct >= 70 ? 'emerald' : item.pct >= 50 ? 'amber' : 'red'}
                  size="sm"
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Weak Areas */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Areas to Improve</h2>
          <div className="space-y-3">
            {[
              { area: 'Writing Task Response', suggestion: 'Practice addressing all parts of the question', priority: 'high' },
              { area: 'Matching Headings', suggestion: 'Focus on identifying main ideas vs. details', priority: 'medium' },
              { area: 'Sentence Completion', suggestion: 'Practice scanning for specific information', priority: 'medium' },
              { area: 'Speaking Vocabulary', suggestion: 'Learn more topic-specific vocabulary', priority: 'low' },
            ].map((item) => (
              <div key={item.area} className="rounded-lg border border-gray-200 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">{item.area}</span>
                  <Badge variant={item.priority === 'high' ? 'danger' : item.priority === 'medium' ? 'warning' : 'info'}>
                    {item.priority}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-gray-500">{item.suggestion}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
