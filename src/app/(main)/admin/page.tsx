'use client';

import {
  Users, DollarSign,
  Activity, Award
} from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';

const metrics = [
  { label: 'Total Users', value: '12,456', change: '+340', icon: Users, color: 'bg-blue-50 text-blue-600' },
  { label: 'Revenue (MTD)', value: '$24,580', change: '+12%', icon: DollarSign, color: 'bg-emerald-50 text-emerald-600' },
  { label: 'Active Users', value: '3,892', change: '+8%', icon: Activity, color: 'bg-purple-50 text-purple-600' },
  { label: 'Premium Users', value: '1,245', change: '+56', icon: Award, color: 'bg-amber-50 text-amber-600' },
];

const recentUsers = [
  { name: 'Nguyen Van A', email: 'nguyenvana@email.com', role: 'STUDENT', plan: 'Premium', joined: '2025-04-22' },
  { name: 'Tran Thi B', email: 'tranthib@email.com', role: 'STUDENT', plan: 'Free', joined: '2025-04-21' },
  { name: 'Le Van C', email: 'levanc@email.com', role: 'TEACHER', plan: 'School', joined: '2025-04-20' },
  { name: 'Pham D', email: 'phamd@email.com', role: 'STUDENT', plan: 'Premium', joined: '2025-04-19' },
];

const retentionData = [
  { period: 'Day 1', rate: 85 },
  { period: 'Day 7', rate: 62 },
  { period: 'Day 14', rate: 48 },
  { period: 'Day 30', rate: 35 },
  { period: 'Day 60', rate: 28 },
  { period: 'Day 90', rate: 22 },
];

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Platform metrics and management</p>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.label} className="p-4">
            <div className="flex items-center justify-between">
              <div className={`rounded-lg p-2 ${metric.color}`}>
                <metric.icon size={20} />
              </div>
              <Badge variant="success">{metric.change}</Badge>
            </div>
            <p className="mt-3 text-2xl font-bold text-gray-900">{metric.value}</p>
            <p className="text-xs text-gray-500">{metric.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Monthly Revenue</h2>
          <div className="flex items-end gap-2 h-48">
            {[
              { month: 'Jan', revenue: 12000 },
              { month: 'Feb', revenue: 14500 },
              { month: 'Mar', revenue: 16800 },
              { month: 'Apr', revenue: 18200 },
              { month: 'May', revenue: 19500 },
              { month: 'Jun', revenue: 21000 },
              { month: 'Jul', revenue: 22400 },
              { month: 'Aug', revenue: 24580 },
            ].map((m) => (
              <div key={m.month} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-md bg-emerald-500 hover:bg-emerald-600 transition-colors"
                  style={{ height: `${(m.revenue / 25000) * 100}%`, minHeight: '4px' }}
                />
                <span className="text-xs text-gray-500">{m.month}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Retention */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Retention Metrics</h2>
          <div className="space-y-3">
            {retentionData.map((item) => (
              <div key={item.period}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700">{item.period}</span>
                  <span className="text-sm font-medium text-gray-900">{item.rate}%</span>
                </div>
                <ProgressBar
                  value={item.rate}
                  max={100}
                  color={item.rate >= 50 ? 'emerald' : item.rate >= 30 ? 'amber' : 'red'}
                  size="sm"
                />
              </div>
            ))}
          </div>
        </Card>

        {/* LTV Dashboard */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">LTV Metrics</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-gray-50 p-3 text-center">
              <p className="text-2xl font-bold text-gray-900">$86</p>
              <p className="text-xs text-gray-500">Avg. LTV</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-3 text-center">
              <p className="text-2xl font-bold text-gray-900">$19</p>
              <p className="text-xs text-gray-500">Avg. CAC</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-3 text-center">
              <p className="text-2xl font-bold text-gray-900">4.5x</p>
              <p className="text-xs text-gray-500">LTV:CAC</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-3 text-center">
              <p className="text-2xl font-bold text-gray-900">5.2%</p>
              <p className="text-xs text-gray-500">Churn Rate</p>
            </div>
          </div>
        </Card>

        {/* Recent Users */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Users</h2>
          <div className="space-y-3">
            {recentUsers.map((user) => (
              <div key={user.email} className="flex items-center gap-3 rounded-lg border border-gray-100 p-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">
                  {user.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
                <Badge variant={user.plan === 'Premium' ? 'success' : user.plan === 'School' ? 'info' : 'default'}>
                  {user.plan}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
