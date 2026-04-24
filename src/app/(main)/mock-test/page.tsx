'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FileText, Clock, BarChart3, Lock, ChevronRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { MOCK_TESTS } from '@/lib/mock-data';
import { useStore } from '@/store/useStore';

const filters = ['All', 'Full Mock', 'Listening', 'Reading', 'Writing'];

export default function MockTestListPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const { user } = useStore();

  const filteredTests = MOCK_TESTS.filter((test) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Full Mock') return test.type === 'FULL_MOCK';
    return test.type === activeFilter.toUpperCase();
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mock Tests</h1>
          <p className="mt-1 text-sm text-gray-500">British Council-standard IELTS simulation tests</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="info">{filteredTests.length} tests available</Badge>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
              activeFilter === filter
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Test Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTests.map((test) => {
          const isFree = test.isFree;
          const canAccess = isFree || user?.isPremium;

          return (
            <Card key={test.id} hover className="flex flex-col p-6">
              <div className="flex items-start justify-between">
                <div className={`rounded-lg p-3 ${
                  test.type === 'FULL_MOCK' ? 'bg-indigo-50 text-indigo-600' :
                  test.type === 'LISTENING' ? 'bg-blue-50 text-blue-600' :
                  test.type === 'READING' ? 'bg-emerald-50 text-emerald-600' :
                  'bg-purple-50 text-purple-600'
                }`}>
                  <FileText size={24} />
                </div>
                <div className="flex gap-2">
                  {isFree ? (
                    <Badge variant="success">Free</Badge>
                  ) : (
                    <Badge variant="warning">Premium</Badge>
                  )}
                  <Badge>
                    {test.difficulty.replace('BAND_', '').replace('_', '-').replace('45', '4.5').replace('65', '6.5')}
                  </Badge>
                </div>
              </div>

              <h3 className="mt-4 text-base font-semibold text-gray-900">{test.title}</h3>

              <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Clock size={14} />
                  <span>{Math.floor(test.duration / 60)} mins</span>
                </div>
                <div className="flex items-center gap-1">
                  <BarChart3 size={14} />
                  <span>{test.sections.reduce((a, s) => a + s.questions.length, 0)} questions</span>
                </div>
              </div>

              <div className="mt-auto pt-4">
                {canAccess ? (
                  <Link href={`/mock-test/${test.id}`}>
                    <Button className="w-full gap-2">
                      Start Test <ChevronRight size={16} />
                    </Button>
                  </Link>
                ) : (
                  <Button variant="secondary" className="w-full gap-2" disabled>
                    <Lock size={14} /> Upgrade to Access
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
