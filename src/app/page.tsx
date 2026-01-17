import Link from 'next/link';
import { ArrowRight, Layout, Zap, CheckCircle, Trello } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col font-sans text-foreground">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Layout className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-gray-900">FocusDesk</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors uppercase tracking-wider">
              Log In
            </Link>
            <Link
              href="/dashboard"
              className="px-5 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 hover:scale-105 transition-all shadow-none"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              v2.0 Now Live
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1]">
              Manage Work <br />
              <span className="text-blue-600">With Clarity.</span>
            </h1>
            <p className="text-xl text-gray-500 max-w-lg leading-relaxed font-medium">
              A flat, fast, and distraction-free Kanban board designed for high-performance teams. Stop fighting your tools.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/dashboard"
                className="px-8 py-4 bg-gray-900 text-white rounded-xl font-bold text-lg hover:bg-gray-800 hover:scale-105 transition-all flex items-center gap-2"
              >
                Start for Free <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="px-8 py-4 bg-white border-2 border-gray-200 text-gray-600 rounded-xl font-bold text-lg hover:border-gray-300 hover:bg-gray-50 transition-all">
                View Demo
              </button>
            </div>
            <div className="pt-4 flex items-center gap-6 text-sm text-gray-400 font-semibold">
              <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-emerald-500" /> No Credit Card</span>
              <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-emerald-500" /> Open Source</span>
            </div>
          </div>

          {/* Hero Visual - Simulated App Interface */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-100 to-amber-100 rounded-[2rem] opacity-50 blur-2xl"></div>
            <div className="relative bg-white rounded-2xl border-4 border-gray-100 p-6 shadow-xl shadow-gray-200/50 hover:-translate-y-2 transition-transform duration-500">
              {/* Mock App Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-extrabold text-gray-900">Product Launch</h3>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Kanban Board</p>
                </div>
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-emerald-100 border-2 border-white"></div>
                </div>
              </div>

              {/* Mock Columns */}
              <div className="grid grid-cols-2 gap-4">
                {/* Column 1 */}
                <div className="bg-zinc-50 rounded-xl p-4 border border-zinc-100">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold text-gray-600 uppercase tracking-wider">Doing</span>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded font-bold">3</span>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-white p-4 rounded-lg border-2 border-gray-100 shadow-none hover:border-blue-400 cursor-pointer transition-colors group">
                      <div className="h-2 w-16 bg-amber-100 rounded-full mb-2"></div>
                      <p className="font-bold text-gray-800 text-sm group-hover:text-blue-600 transition-colors">Refactor Authentication</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border-2 border-gray-100 shadow-none hover:border-blue-400 cursor-pointer transition-colors group">
                      <div className="h-2 w-12 bg-emerald-100 rounded-full mb-2"></div>
                      <p className="font-bold text-gray-800 text-sm group-hover:text-blue-600 transition-colors">Update Landing Page</p>
                    </div>
                  </div>
                </div>

                {/* Column 2 */}
                <div className="bg-zinc-50 rounded-xl p-4 border border-zinc-100">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold text-gray-600 uppercase tracking-wider">Done</span>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded font-bold">12</span>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-white p-4 rounded-lg border-2 border-gray-100 shadow-none opacity-60">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-3 h-3 text-emerald-500" />
                        <div className="h-2 w-20 bg-gray-100 rounded-full"></div>
                      </div>
                      <p className="font-bold text-gray-500 text-sm line-through">Setup Database</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Why define your workflow?</h2>
            <p className="text-lg text-gray-500 font-medium">Everything you need to ship projects faster, without the clutter of traditional project management tools.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Flat Design', desc: 'No shadows, no gradients. Just pure content and focus.', icon: <Layout className="w-6 h-6 text-blue-600" /> },
              { title: 'Lightning Fast', desc: 'Built on Next.js 16 for instant page loads and interactions.', icon: <Zap className="w-6 h-6 text-amber-500" /> },
              { title: 'Focus First', desc: 'Minimal interface designed to keep you in the flow state.', icon: <Trello className="w-6 h-6 text-emerald-500" /> }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-zinc-50 border-4 border-transparent hover:border-gray-100 transition-all duration-300 group">
                <div className="w-12 h-12 bg-white rounded-xl border-2 border-gray-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-500 font-medium leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-zinc-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-900 rounded-md flex items-center justify-center">
              <Layout className="text-white w-3 h-3" />
            </div>
            <span className="font-bold text-gray-900">FocusDesk</span>
          </div>
          <p className="text-gray-400 text-sm font-semibold">© 2026 FocusDesk Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
