'use client';

import { Trophy, Flame, Star, Medal } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import BandScore from '@/components/ui/BandScore';
import { cn } from '@/lib/utils';

const leaderboardData = [
  { rank: 1, name: 'Nguyen Minh', xp: 12450, streak: 42, band: 8.0, avatar: 'NM' },
  { rank: 2, name: 'Sarah K.', xp: 11200, streak: 35, band: 7.5, avatar: 'SK' },
  { rank: 3, name: 'Ahmed R.', xp: 10890, streak: 28, band: 7.5, avatar: 'AR' },
  { rank: 4, name: 'Li Wei', xp: 9750, streak: 21, band: 7.0, avatar: 'LW' },
  { rank: 5, name: 'Maria G.', xp: 8900, streak: 19, band: 7.0, avatar: 'MG' },
  { rank: 6, name: 'Demo Student', xp: 2450, streak: 7, band: 6.5, avatar: 'DS' },
  { rank: 7, name: 'John D.', xp: 2100, streak: 5, band: 6.0, avatar: 'JD' },
  { rank: 8, name: 'Yuki T.', xp: 1800, streak: 14, band: 6.0, avatar: 'YT' },
  { rank: 9, name: 'Pedro S.', xp: 1650, streak: 3, band: 5.5, avatar: 'PS' },
  { rank: 10, name: 'Anna K.', xp: 1200, streak: 8, band: 5.5, avatar: 'AK' },
];

function getRankIcon(rank: number) {
  if (rank === 1) return <Trophy size={20} className="text-yellow-500" />;
  if (rank === 2) return <Medal size={20} className="text-gray-400" />;
  if (rank === 3) return <Medal size={20} className="text-amber-600" />;
  return <span className="text-sm font-bold text-gray-400 w-5 text-center">{rank}</span>;
}

export default function LeaderboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Leaderboard</h1>
        <p className="mt-1 text-sm text-gray-500">Compete with learners worldwide</p>
      </div>

      {/* Top 3 */}
      <div className="grid gap-4 sm:grid-cols-3">
        {leaderboardData.slice(0, 3).map((user, idx) => (
          <Card
            key={user.rank}
            className={cn(
              'p-6 text-center',
              idx === 0 && 'ring-2 ring-yellow-300 bg-gradient-to-b from-yellow-50 to-white',
              idx === 1 && 'bg-gradient-to-b from-gray-50 to-white',
              idx === 2 && 'bg-gradient-to-b from-amber-50 to-white',
            )}
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center">
              {getRankIcon(user.rank)}
            </div>
            <div className="mx-auto mt-3 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-600">
              {user.avatar}
            </div>
            <h3 className="mt-2 text-base font-semibold text-gray-900">{user.name}</h3>
            <div className="mt-2 flex items-center justify-center gap-3">
              <div className="flex items-center gap-1 text-sm">
                <Star size={14} className="text-yellow-500" />
                <span className="font-medium">{user.xp.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <Flame size={14} className="text-orange-500" />
                <span className="font-medium">{user.streak}</span>
              </div>
            </div>
            <BandScore band={user.band} size="sm" className="mt-2" />
          </Card>
        ))}
      </div>

      {/* Full leaderboard */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Rank</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Student</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500">XP</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500">Streak</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500">Band</th>
              </tr>
            </thead>
            <tbody>
              {leaderboardData.map((user) => (
                <tr
                  key={user.rank}
                  className={cn(
                    'border-b transition-colors hover:bg-gray-50',
                    user.name === 'Demo Student' && 'bg-indigo-50'
                  )}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center">{getRankIcon(user.rank)}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">
                        {user.avatar}
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        {user.name}
                        {user.name === 'Demo Student' && <Badge variant="info" className="ml-2">You</Badge>}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-1 text-sm">
                      <Star size={14} className="text-yellow-500" />
                      {user.xp.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-1 text-sm">
                      <Flame size={14} className="text-orange-500" />
                      {user.streak} days
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <BandScore band={user.band} size="sm" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
