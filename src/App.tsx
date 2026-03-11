import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  ArrowRight, 
  ChevronRight,
  LifeBuoy,
  Megaphone,
  BookOpen,
  Send
} from 'lucide-react';
import { THREATS, SECURITY_TIPS, ThreatInfo } from './constants';
import { PhishingSimulator } from './components/PhishingSimulator';
import { PasswordTool } from './components/PasswordTool';

export default function App() {
  const [activeThreat, setActiveThreat] = useState<ThreatInfo | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Shield size={24} />
            </div>
            <div>
              <h1 className="font-bold text-slate-900 leading-none">CyberGuard</h1>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Security Awareness</span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#threats" className="hover:text-indigo-600 transition-colors">Threats</a>
            <a href="#training" className="hover:text-indigo-600 transition-colors">Training</a>
            <a href="#reporting" className="hover:text-indigo-600 transition-colors">Report Incident</a>
          </nav>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2">
            <Megaphone size={16} />
            Internal Alerts
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12 space-y-16">
        {/* Hero Section */}
        <section className="text-center space-y-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-widest"
          >
            <Info size={14} />
            Employee Training Portal
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight"
          >
            Your Security is Our <br /> <span className="text-indigo-600">Strongest Defense.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 max-w-2xl mx-auto text-lg"
          >
            Learn how to identify, prevent, and report cybersecurity threats. Together, we can keep our organization's data safe and secure.
          </motion.p>
        </section>

        {/* Threat Library */}
        <section id="threats" className="space-y-8">
          <div className="flex items-end justify-between">
            <div className="space-y-1">
              <h3 className="text-2xl font-bold text-slate-900">Common Cyber Threats</h3>
              <p className="text-slate-500">Understand the risks you face every day.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {THREATS.map((threat, idx) => (
              <motion.div
                key={threat.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setActiveThreat(threat)}
                className="glass-card p-6 cursor-pointer hover:border-indigo-300 hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <threat.icon size={24} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">{threat.name}</h4>
                <p className="text-slate-600 text-sm line-clamp-2 mb-4">
                  {threat.explanation}
                </p>
                <div className="flex items-center text-indigo-600 text-sm font-semibold gap-1">
                  Learn More <ChevronRight size={16} />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Interactive Training */}
        <section id="training" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <PhishingSimulator />
          <PasswordTool />
        </section>

        {/* Incident Reporting */}
        <section id="reporting" className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-xs font-bold uppercase tracking-widest">
                <AlertTriangle size={14} />
                Emergency Protocol
              </div>
              <h3 className="text-3xl md:text-4xl font-bold">Spotted something suspicious?</h3>
              <p className="text-slate-400 text-lg">
                Reporting a potential threat quickly can save the entire organization from a major breach. Don't hesitate—report it immediately.
              </p>
              <div className="space-y-4">
                {[
                  "Do not click or download anything.",
                  "Take a screenshot of the suspicious item.",
                  "Forward the email to security@company.com",
                  "Call the IT Helpdesk at ext. 9999"
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-[10px] font-bold">
                      {i + 1}
                    </div>
                    <span className="text-slate-300">{step}</span>
                  </div>
                ))}
              </div>
              <button className="mt-4 px-8 py-4 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-100 transition-colors flex items-center gap-2">
                <Send size={18} />
                Submit Incident Report
              </button>
            </div>
            <div className="hidden lg:block relative">
              <div className="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-full" />
              <div className="relative bg-slate-800 border border-slate-700 p-8 rounded-2xl shadow-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center">
                    <LifeBuoy size={24} />
                  </div>
                  <div>
                    <p className="font-bold">Security Operations Center</p>
                    <p className="text-xs text-slate-400">Available 24/7 for all employees</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-4 bg-slate-700 rounded w-3/4" />
                  <div className="h-4 bg-slate-700 rounded w-1/2" />
                  <div className="h-4 bg-slate-700 rounded w-5/6" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Tips Campaign */}
        <section className="space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-slate-900">Quick Security Tips</h3>
            <p className="text-slate-500">Bite-sized habits for a safer workplace.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {SECURITY_TIPS.map((tip, i) => (
              <div key={i} className="bg-white border border-slate-200 px-6 py-4 rounded-2xl shadow-sm flex items-center gap-3 max-w-md">
                <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                <p className="text-sm text-slate-700 font-medium">{tip}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Threat Detail Modal */}
      <AnimatePresence>
        {activeThreat && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveThreat(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl"
            >
              <div className="p-8 md:p-12 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                      <activeThreat.icon size={32} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900">{activeThreat.name}</h2>
                      <p className="text-slate-500">Threat Awareness Guide</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveThreat(null)}
                    className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 transition-colors"
                  >
                    <ArrowRight className="rotate-45" size={20} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">Simple Explanation</h4>
                      <p className="text-slate-700 leading-relaxed">{activeThreat.explanation}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">Realistic Scenario</h4>
                      <div className="p-4 bg-slate-50 border-l-4 border-indigo-500 rounded-r-xl italic text-slate-600">
                        "{activeThreat.scenario}"
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-widest text-red-400 mb-2">Warning Signs</h4>
                      <ul className="space-y-2">
                        {activeThreat.redFlags.map((flag, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                            <AlertTriangle size={16} className="text-red-400 shrink-0 mt-0.5" />
                            {flag}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-widest text-emerald-400 mb-2">Best Practices</h4>
                      <ul className="space-y-2">
                        {activeThreat.bestPractices.map((bp, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                            <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                            {bp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-100">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4">Recommended Actions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {activeThreat.actions.map((action, i) => (
                      <div key={i} className="p-4 bg-indigo-50 text-indigo-700 rounded-xl text-sm font-medium text-center">
                        {action}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-slate-400">
            <Shield size={20} />
            <span className="font-bold tracking-tight">CyberGuard</span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2026 Internal Security Awareness Program. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
