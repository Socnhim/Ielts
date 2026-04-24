'use client';

import { useState } from 'react';
import {
  Users, Plus,
  TrendingUp, Clock, FileText
} from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import BandScore from '@/components/ui/BandScore';
import ProgressBar from '@/components/ui/ProgressBar';

const classes = [
  {
    id: 'c1',
    name: 'IELTS Band 6.5 - Morning',
    code: 'IE65M',
    students: 24,
    avgBand: 5.8,
    assignments: 12,
  },
  {
    id: 'c2',
    name: 'IELTS Band 7+ - Advanced',
    code: 'IE7A',
    students: 18,
    avgBand: 6.5,
    assignments: 8,
  },
];

const students = [
  { name: 'Nguyen Minh', band: 6.5, progress: 72, lastActive: '2 hours ago', improvement: '+0.5' },
  { name: 'Tran Thi Lan', band: 6.0, progress: 58, lastActive: '1 day ago', improvement: '+0.5' },
  { name: 'Le Van Hung', band: 5.5, progress: 45, lastActive: '3 hours ago', improvement: '+1.0' },
  { name: 'Pham Duc Anh', band: 7.0, progress: 85, lastActive: '30 mins ago', improvement: '+0.5' },
  { name: 'Vo Thi Mai', band: 5.0, progress: 32, lastActive: '2 days ago', improvement: '0.0' },
];

const assignments = [
  { title: 'Reading: T/F/NG Practice Set 3', due: '2025-04-25', submitted: 18, total: 24, avgScore: 7.2 },
  { title: 'Writing Task 2: Environment Essay', due: '2025-04-23', submitted: 22, total: 24, avgScore: 6.0 },
  { title: 'Mock Test 4 - Full Simulation', due: '2025-04-28', submitted: 5, total: 24, avgScore: 6.5 },
];

export default function TeacherPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'assignments'>('overview');

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">Manage classes, students, and assignments</p>
        </div>
        <Button className="gap-2">
          <Plus size={16} /> Create Assignment
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
        {(['overview', 'students', 'assignments'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <>
          {/* Classes */}
          <div className="grid gap-4 sm:grid-cols-2">
            {classes.map((cls) => (
              <Card key={cls.id} hover className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">{cls.name}</h3>
                    <p className="text-xs text-gray-500">Code: {cls.code}</p>
                  </div>
                  <BandScore band={cls.avgBand} size="sm" label="Avg" />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-lg bg-gray-50 p-2 text-center">
                    <p className="text-lg font-bold text-gray-900">{cls.students}</p>
                    <p className="text-xs text-gray-500">Students</p>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-2 text-center">
                    <p className="text-lg font-bold text-gray-900">{cls.assignments}</p>
                    <p className="text-xs text-gray-500">Assignments</p>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-2 text-center">
                    <p className="text-lg font-bold text-emerald-600">+0.5</p>
                    <p className="text-xs text-gray-500">Avg Growth</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="grid gap-4 sm:grid-cols-4">
            <Card className="p-4 text-center">
              <Users size={24} className="mx-auto text-blue-500" />
              <p className="mt-2 text-2xl font-bold">42</p>
              <p className="text-xs text-gray-500">Total Students</p>
            </Card>
            <Card className="p-4 text-center">
              <TrendingUp size={24} className="mx-auto text-emerald-500" />
              <p className="mt-2 text-2xl font-bold">6.1</p>
              <p className="text-xs text-gray-500">Avg Band</p>
            </Card>
            <Card className="p-4 text-center">
              <FileText size={24} className="mx-auto text-purple-500" />
              <p className="mt-2 text-2xl font-bold">20</p>
              <p className="text-xs text-gray-500">Assignments</p>
            </Card>
            <Card className="p-4 text-center">
              <Clock size={24} className="mx-auto text-amber-500" />
              <p className="mt-2 text-2xl font-bold">85%</p>
              <p className="text-xs text-gray-500">Completion Rate</p>
            </Card>
          </div>
        </>
      )}

      {activeTab === 'students' && (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Student</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500">Band</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500">Progress</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500">Improvement</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500">Last Active</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.name} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">
                          {student.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                        </div>
                        <span className="text-sm font-medium text-gray-900">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <BandScore band={student.band} size="sm" />
                    </td>
                    <td className="px-4 py-3">
                      <ProgressBar value={student.progress} max={100} size="sm" color="indigo" />
                      <p className="text-xs text-gray-500 text-center mt-1">{student.progress}%</p>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Badge variant={student.improvement !== '0.0' ? 'success' : 'default'}>
                        {student.improvement}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right text-sm text-gray-500">{student.lastActive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {activeTab === 'assignments' && (
        <div className="space-y-4">
          {assignments.map((assignment) => (
            <Card key={assignment.title} className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{assignment.title}</h3>
                  <p className="text-xs text-gray-500">Due: {assignment.due}</p>
                </div>
                <BandScore band={assignment.avgScore} size="sm" label="Avg Score" />
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-500">Submissions</span>
                  <span className="text-xs font-medium">{assignment.submitted}/{assignment.total}</span>
                </div>
                <ProgressBar
                  value={assignment.submitted}
                  max={assignment.total}
                  color={assignment.submitted === assignment.total ? 'emerald' : 'indigo'}
                  size="sm"
                />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
