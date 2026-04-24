'use client';

import { useState } from 'react';
import {
  GraduationCap, Target, CheckCircle, Circle, Lock,
  ChevronRight, BookOpen, Mic, FileText, Zap
} from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import BandScore from '@/components/ui/BandScore';
import { cn } from '@/lib/utils';

interface Milestone {
  id: string;
  title: string;
  band: string;
  status: 'completed' | 'current' | 'locked';
  tasks: {
    id: string;
    title: string;
    skill: string;
    type: string;
    completed: boolean;
  }[];
}

const milestones: Milestone[] = [
  {
    id: 'm1',
    title: 'Foundation',
    band: '0-3',
    status: 'completed',
    tasks: [
      { id: 't1', title: 'Basic Grammar Review', skill: 'Writing', type: 'lesson', completed: true },
      { id: 't2', title: 'Essential Vocabulary (500 words)', skill: 'Reading', type: 'flashcards', completed: true },
      { id: 't3', title: 'Listening Basics', skill: 'Listening', type: 'practice', completed: true },
      { id: 't4', title: 'Introduction to IELTS Format', skill: 'General', type: 'lesson', completed: true },
    ],
  },
  {
    id: 'm2',
    title: 'Elementary',
    band: '3-4.5',
    status: 'completed',
    tasks: [
      { id: 't5', title: 'Sentence Structure', skill: 'Writing', type: 'lesson', completed: true },
      { id: 't6', title: 'Skimming & Scanning', skill: 'Reading', type: 'practice', completed: true },
      { id: 't7', title: 'Note-taking Skills', skill: 'Listening', type: 'practice', completed: true },
      { id: 't8', title: 'Basic Speaking Practice', skill: 'Speaking', type: 'speaking', completed: true },
    ],
  },
  {
    id: 'm3',
    title: 'Intermediate',
    band: '4.5-6.5',
    status: 'current',
    tasks: [
      { id: 't9', title: 'Task 2 Essay Structure', skill: 'Writing', type: 'lesson', completed: true },
      { id: 't10', title: 'T/F/NG Strategy', skill: 'Reading', type: 'practice', completed: true },
      { id: 't11', title: 'Matching Headings Practice', skill: 'Reading', type: 'practice', completed: false },
      { id: 't12', title: 'Part 2 Cue Card Practice', skill: 'Speaking', type: 'speaking', completed: false },
      { id: 't13', title: 'Academic Vocabulary (1000+)', skill: 'Reading', type: 'flashcards', completed: false },
      { id: 't14', title: 'Full Mock Test 1', skill: 'General', type: 'mock_test', completed: false },
    ],
  },
  {
    id: 'm4',
    title: 'Advanced',
    band: '6.5-8+',
    status: 'locked',
    tasks: [
      { id: 't15', title: 'Complex Essay Arguments', skill: 'Writing', type: 'lesson', completed: false },
      { id: 't16', title: 'Speed Reading Techniques', skill: 'Reading', type: 'practice', completed: false },
      { id: 't17', title: 'Advanced Discussion Topics', skill: 'Speaking', type: 'speaking', completed: false },
      { id: 't18', title: 'Full Mock Test (Band 7+)', skill: 'General', type: 'mock_test', completed: false },
    ],
  },
];

function getTaskIcon(type: string) {
  switch (type) {
    case 'lesson': return BookOpen;
    case 'practice': return FileText;
    case 'speaking': return Mic;
    case 'flashcards': return Zap;
    case 'mock_test': return Target;
    default: return BookOpen;
  }
}

export default function LearningPathPage() {
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>('m3');

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Learning Path</h1>
          <p className="mt-1 text-sm text-gray-500">Adaptive roadmap from Band 0 to 8+</p>
        </div>
        <Card className="px-4 py-3 flex items-center gap-4">
          <div>
            <p className="text-xs text-gray-500">Current Level</p>
            <p className="text-sm font-semibold text-indigo-600">Intermediate (4.5-6.5)</p>
          </div>
          <BandScore band={6.5} size="sm" />
        </Card>
      </div>

      {/* Overall Progress */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-semibold text-gray-900">Overall Progress</h2>
          <span className="text-sm text-gray-500">60% complete</span>
        </div>
        <ProgressBar value={60} max={100} color="indigo" size="md" />
        <div className="mt-4 grid grid-cols-4 gap-2">
          {milestones.map((m) => (
            <div
              key={m.id}
              className={cn(
                'rounded-lg p-2 text-center text-xs font-medium',
                m.status === 'completed' ? 'bg-emerald-50 text-emerald-700' :
                m.status === 'current' ? 'bg-indigo-50 text-indigo-700 ring-2 ring-indigo-200' :
                'bg-gray-50 text-gray-400'
              )}
            >
              {m.title}
              <p className="text-[10px] opacity-70">Band {m.band}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Milestones */}
      <div className="space-y-4">
        {milestones.map((milestone) => {
          const completedTasks = milestone.tasks.filter((t) => t.completed).length;
          const progress = (completedTasks / milestone.tasks.length) * 100;
          const isExpanded = expandedMilestone === milestone.id;

          return (
            <Card key={milestone.id} className={cn(
              'overflow-hidden',
              milestone.status === 'current' && 'ring-2 ring-indigo-200'
            )}>
              <button
                onClick={() => setExpandedMilestone(isExpanded ? null : milestone.id)}
                className="flex w-full items-center gap-4 p-4 text-left hover:bg-gray-50"
              >
                <div className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full',
                  milestone.status === 'completed' ? 'bg-emerald-100' :
                  milestone.status === 'current' ? 'bg-indigo-100' :
                  'bg-gray-100'
                )}>
                  {milestone.status === 'completed' ? (
                    <CheckCircle size={20} className="text-emerald-600" />
                  ) : milestone.status === 'locked' ? (
                    <Lock size={20} className="text-gray-400" />
                  ) : (
                    <GraduationCap size={20} className="text-indigo-600" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold text-gray-900">{milestone.title}</h3>
                    <Badge variant={
                      milestone.status === 'completed' ? 'success' :
                      milestone.status === 'current' ? 'info' : 'default'
                    }>
                      Band {milestone.band}
                    </Badge>
                    {milestone.status === 'current' && <Badge variant="warning">In Progress</Badge>}
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <ProgressBar value={progress} max={100} size="sm" className="flex-1" color={
                      milestone.status === 'completed' ? 'emerald' : 'indigo'
                    } />
                    <span className="text-xs text-gray-500">{completedTasks}/{milestone.tasks.length}</span>
                  </div>
                </div>
                <ChevronRight size={18} className={cn(
                  'text-gray-400 transition-transform',
                  isExpanded && 'rotate-90'
                )} />
              </button>

              {isExpanded && (
                <div className="border-t bg-gray-50 px-4 py-3">
                  <div className="space-y-2">
                    {milestone.tasks.map((task) => {
                      const TaskIcon = getTaskIcon(task.type);
                      return (
                        <div
                          key={task.id}
                          className={cn(
                            'flex items-center gap-3 rounded-lg bg-white p-3 border',
                            task.completed ? 'border-emerald-200' : 'border-gray-200'
                          )}
                        >
                          {task.completed ? (
                            <CheckCircle size={18} className="text-emerald-500 shrink-0" />
                          ) : milestone.status === 'locked' ? (
                            <Lock size={18} className="text-gray-300 shrink-0" />
                          ) : (
                            <Circle size={18} className="text-gray-300 shrink-0" />
                          )}
                          <TaskIcon size={16} className="text-gray-400 shrink-0" />
                          <div className="flex-1">
                            <p className={cn(
                              'text-sm font-medium',
                              task.completed ? 'text-gray-500 line-through' : 'text-gray-900'
                            )}>
                              {task.title}
                            </p>
                          </div>
                          <Badge>{task.skill}</Badge>
                          {!task.completed && milestone.status !== 'locked' && (
                            <Button size="sm" variant="ghost">Start</Button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
