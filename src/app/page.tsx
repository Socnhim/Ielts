'use client';

import Link from 'next/link';
import {
  BookOpen, Mic, PenTool, FileText, BarChart3, Shield,
  ChevronRight, Star, Zap, Check
} from 'lucide-react';
import Button from '@/components/ui/Button';

const features = [
  {
    icon: FileText,
    title: 'BC Mock Tests',
    description: 'Full IELTS simulation with British Council-standard interface, timer, and scoring.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: PenTool,
    title: 'AI Writing Lab',
    description: 'Get instant band scores with detailed feedback on all 4 criteria from our AI engine.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: Mic,
    title: 'Speaking Room',
    description: 'Practice all 3 parts with speech-to-text analysis and pronunciation scoring.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: BookOpen,
    title: 'Smart Practice',
    description: '1000+ questions with adaptive difficulty and instant explanations.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description: 'Track your progress with detailed skill breakdowns and performance trends.',
    color: 'bg-rose-50 text-rose-600',
  },
  {
    icon: Shield,
    title: 'Anti-Cheat',
    description: 'Tab-switching detection and timer lock for authentic exam experience.',
    color: 'bg-indigo-50 text-indigo-600',
  },
];

const pricingPlans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    features: ['3 mock tests/month', 'Basic practice questions', 'Limited AI feedback', 'Progress tracking'],
    cta: 'Start Free',
    highlighted: false,
  },
  {
    name: 'Premium',
    price: '$19',
    period: '/month',
    features: ['Unlimited mock tests', 'Full AI Writing & Speaking', 'Advanced analytics', 'Personalized study plan', 'Priority support', 'Ad-free experience'],
    cta: 'Start Premium',
    highlighted: true,
  },
  {
    name: 'School',
    price: 'Custom',
    period: 'per student',
    features: ['Everything in Premium', 'Teacher dashboard', 'Class management', 'Assignment system', 'Bulk licensing', 'API access'],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

const stats = [
  { value: '50K+', label: 'Active Students' },
  { value: '7.5', label: 'Avg. Band Improvement' },
  { value: '1000+', label: 'Practice Questions' },
  { value: '98%', label: 'Satisfaction Rate' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white font-bold">
              IE
            </div>
            <span className="text-xl font-bold text-gray-900">IELTS Pro</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-gray-600 hover:text-gray-900">Features</a>
            <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900">Pricing</a>
            <a href="#testimonials" className="text-sm text-gray-600 hover:text-gray-900">Reviews</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link href="/dashboard">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden pt-24 sm:pt-32 pb-16 sm:pb-24">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-sm text-indigo-700 mb-6">
            <Zap size={14} />
            <span>AI-Powered IELTS Preparation</span>
          </div>
          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
            Achieve Your Target
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> IELTS Band Score</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            British Council-standard mock tests with AI-powered writing and speaking evaluation.
            Adaptive learning from Band 0 to 8+. Join 50,000+ students worldwide.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/dashboard">
              <Button size="lg" className="gap-2 px-8">
                Start Learning Free <ChevronRight size={18} />
              </Button>
            </Link>
            <Link href="/mock-test">
              <Button variant="outline" size="lg" className="gap-2 px-8">
                Try a Mock Test
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-indigo-600">{stat.value}</p>
                <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Everything You Need to Ace IELTS</h2>
            <p className="mt-4 text-lg text-gray-600">Comprehensive tools designed for maximum score improvement</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-gray-200 p-6 transition-all hover:border-indigo-200 hover:shadow-lg"
              >
                <div className={`inline-flex rounded-lg p-3 ${feature.color}`}>
                  <feature.icon size={24} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{feature.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BC Mock Test Preview */}
      <section className="bg-gray-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">British Council Standard Mock Tests</h2>
              <p className="mt-4 text-gray-600">
                Experience the real IELTS exam with our BC-standard interface. Every detail is replicated for an authentic test experience.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Side-by-side passage & questions layout',
                  'Real-time timer per section',
                  'Highlight text & flag questions',
                  'Auto-save answers',
                  'Tab-switching detection',
                  'Accurate band score conversion',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                    <Check size={16} className="text-emerald-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/mock-test" className="mt-8 inline-block">
                <Button className="gap-2">
                  Try Mock Test <ChevronRight size={16} />
                </Button>
              </Link>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-lg">
              <div className="flex items-center justify-between rounded-t-lg bg-gray-800 px-4 py-3">
                <span className="text-sm font-medium text-white">IELTS Academic Reading - Test 1</span>
                <span className="rounded bg-red-500 px-2 py-0.5 text-xs font-medium text-white">54:23</span>
              </div>
              <div className="grid grid-cols-2 gap-4 p-4">
                <div className="space-y-2 text-xs text-gray-600">
                  <div className="h-3 w-full rounded bg-gray-100" />
                  <div className="h-3 w-5/6 rounded bg-gray-100" />
                  <div className="h-3 w-full rounded bg-gray-100" />
                  <div className="h-3 w-4/5 rounded bg-gray-100" />
                  <div className="mt-3 h-3 w-full rounded bg-yellow-100" />
                  <div className="h-3 w-5/6 rounded bg-gray-100" />
                  <div className="h-3 w-full rounded bg-gray-100" />
                </div>
                <div className="space-y-3 text-xs">
                  <div className="rounded border border-gray-200 p-2">
                    <p className="font-medium text-gray-700">Q1. The passage states...</p>
                    <div className="mt-2 space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full border-2 border-indigo-500 bg-indigo-500" />
                        <span className="text-gray-600">TRUE</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full border-2 border-gray-300" />
                        <span className="text-gray-600">FALSE</span>
                      </div>
                    </div>
                  </div>
                  <div className="rounded border border-amber-200 bg-amber-50 p-2">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-gray-700">Q2. According to...</p>
                      <span className="text-amber-500 text-[10px]">FLAGGED</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-lg text-gray-600">Start free and upgrade when you need more</p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl border p-8 ${
                  plan.highlighted
                    ? 'border-indigo-200 bg-indigo-50 ring-2 ring-indigo-600 relative'
                    : 'border-gray-200 bg-white'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-medium text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-500">/{plan.period}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                      <Check size={16} className="text-emerald-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.highlighted ? 'primary' : 'outline'}
                  className="mt-8 w-full"
                >
                  {plan.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-gray-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-gray-900">What Our Students Say</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: 'Nguyen Minh', band: '7.5', text: 'The mock tests feel exactly like the real exam. I improved from 5.5 to 7.5 in 3 months!' },
              { name: 'Sarah K.', band: '8.0', text: 'The AI writing feedback helped me understand exactly where I was losing marks. Incredible tool!' },
              { name: 'Ahmed R.', band: '7.0', text: 'The speaking practice with instant feedback gave me the confidence I needed for the real test.' },
            ].map((t) => (
              <div key={t.name} className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="mt-4 text-sm text-gray-600">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-medium text-indigo-600">
                      {t.name[0]}
                    </div>
                    <span className="text-sm font-medium text-gray-900">{t.name}</span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                    Band {t.band}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Ready to Start Your IELTS Journey?</h2>
          <p className="mt-4 text-lg text-gray-600">
            Join thousands of students achieving their dream band scores
          </p>
          <Link href="/dashboard" className="mt-8 inline-block">
            <Button size="lg" className="gap-2 px-8">
              Get Started Free <ChevronRight size={18} />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white font-bold text-sm">
                IE
              </div>
              <span className="font-bold text-gray-900">IELTS Pro</span>
            </div>
            <p className="text-sm text-gray-500">&copy; 2025 IELTS Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
