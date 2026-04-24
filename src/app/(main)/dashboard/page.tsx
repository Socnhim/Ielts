'use client';

import Link from 'next/link';
import {
  TrendingUp, Flame, Star,
  ChevronRight, BookOpen, PenTool, Mic, FileText,
} from 'lucide-react';
import Card from '@/components/ui/Card';
import BandScore from '@/components/ui/BandScore';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';
import { useStore } from '@/store/useStore';
import { MOCK_DASHBOARD_STATS } from '@/lib/mock-data';
import { formatBand, getBandColor } from '@/lib/utils';

const quickActions = [
  { href: '/mock-test', icon: FileText, label: 'Mock Test', color: 'bg-blue-50 text-blue-600', desc: 'Take a full test' },
  { href: '/writing', icon: PenTool, label: 'Writing Lab', color: 'bg-purple-50 text-purple-600', desc: 'Submit an essay' },
  { href: '/speaking', icon: Mic, label: 'Speaking', color: 'bg-emerald-50 text-emerald-600', desc: 'Practice speaking' },
  { href: '/practice', icon: BookOpen, label: 'Practice', color: 'bg-amber-50 text-amber-600', desc: 'Drill questions' },
];

export default function DashboardPage() {
  const { user } = useStore();
  const stats = MOCK_DASHBOARD_STATS;

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {user?.name?.split(' ')[0] || 'Student'}!
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Keep up the great work! You&apos;re on a {stats.streak}-day streak.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 rounded-lg bg-orange-50 px-3 py-2">
            <Flame size={18} className="text-orange-500" />
            <span className="text-sm font-semibold text-orange-700">{stats.streak} days</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-yellow-50 px-3 py-2">
            <Star size={18} className="text-yellow-500" />
            <span className="text-sm font-semibold text-yellow-700">{stats.xp} XP</span>
          </div>
        </div>
      </div>

      {/* Band Overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Card className="col-span-1 p-6 text-center sm:col-span-2 lg:col-span-1">
          <BandScore band={stats.overallBand} size="xl" />
          <p className="mt-2 text-sm font-medium text-gray-900">Overall Band</p>
          <div className="mt-2 flex items-center justify-center gap-1 text-sm text-emerald-600">
            <TrendingUp size={14} />
            <span>+0.5 this month</span>
          </div>
        </Card>
        {stats.skillProgress.map((skill) => (
          <Card key={skill.skill} className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">{skill.skill}</span>
              {skill.change > 0 && (
                <Badge variant="success">+{skill.change}</Badge>
              )}
            </div>
            <p className={`mt-2 text-3xl font-bold ${getBandColor(skill.band)}`}>
              {formatBand(skill.band)}
            </p>
            <ProgressBar
              value={skill.band}
              max={9}
              className="mt-3"
              color={skill.band >= 7 ? 'emerald' : skill.band >= 6 ? 'blue' : 'amber'}
            />
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((action) => (
          <Link key={action.href} href={action.href}>
            <Card hover className="flex items-center gap-4 p-4">
              <div className={`rounded-lg p-3 ${action.color}`}>
                <action.icon size={22} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">{action.label}</p>
                <p className="text-xs text-gray-500">{action.desc}</p>
              </div>
              <ChevronRight size={18} className="text-gray-400" />
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Study Progress */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Weekly Study Time</h2>
            <span className="text-sm text-gray-500">This week</span>
          </div>
          <div className="flex items-end gap-2 h-40">
            {stats.weeklyProgress.map((day) => (
              <div key={day.day} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-md bg-indigo-500 transition-all hover:bg-indigo-600"
                  style={{ height: `${(day.minutes / 120) * 100}%`, minHeight: '4px' }}
                />
                <span className="text-xs text-gray-500">{day.day}</span>
                <span className="text-xs font-medium text-gray-700">{day.minutes}m</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Target Progress */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900">Target Progress</h2>
          <div className="mt-4 text-center">
            <div className="relative mx-auto h-32 w-32">
              <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="54" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                <circle
                  cx="60" cy="60" r="54" fill="none" stroke="#6366f1" strokeWidth="8"
                  strokeDasharray={`${(stats.overallBand / (user?.targetBand || 7.5)) * 339} 339`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-gray-900">{formatBand(stats.overallBand)}</span>
                <span className="text-xs text-gray-500">/ {user?.targetBand || 7.5}</span>
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-600">
              {((stats.overallBand / (user?.targetBand || 7.5)) * 100).toFixed(0)}% to your goal
            </p>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Target Band</span>
              <span className="font-medium">{user?.targetBand || 7.5}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Target Date</span>
              <span className="font-medium">Sep 2025</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Days Left</span>
              <span className="font-medium text-amber-600">158</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          <Link href="/analytics" className="text-sm text-indigo-600 hover:text-indigo-700">
            View all
          </Link>
        </div>
        <div className="space-y-3">
          {stats.recentActivity.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center gap-4 rounded-lg border border-gray-100 p-3 hover:bg-gray-50"
            >
              <div className={`rounded-lg p-2 ${
                activity.type === 'mock_test' ? 'bg-blue-50 text-blue-600' :
                activity.type === 'writing' ? 'bg-purple-50 text-purple-600' :
                activity.type === 'speaking' ? 'bg-emerald-50 text-emerald-600' :
                'bg-amber-50 text-amber-600'
              }`}>
                {activity.type === 'mock_test' ? <FileText size={18} /> :
                 activity.type === 'writing' ? <PenTool size={18} /> :
                 activity.type === 'speaking' ? <Mic size={18} /> :
                 <BookOpen size={18} />}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                <p className="text-xs text-gray-500">{activity.date}</p>
              </div>
              <BandScore band={activity.score} size="sm" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
