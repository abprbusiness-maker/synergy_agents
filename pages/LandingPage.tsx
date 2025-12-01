
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bot, 
  Zap, 
  Globe, 
  Shield, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  MessageSquare, 
  Clock 
} from 'lucide-react';

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 font-bold text-xl text-slate-900">
              <div className="w-8 h-8 bg-green-700 rounded-lg flex items-center justify-center text-white">
                <span className="text-lg">S</span>
              </div>
              Synergy Agents
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#benefits" className="text-sm font-medium text-slate-600 hover:text-green-700 transition-colors">Benefits</a>
              <a href="#capabilities" className="text-sm font-medium text-slate-600 hover:text-green-700 transition-colors">Capabilities</a>
              <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-green-700 transition-colors">Pricing</a>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate('/login')}
                className="text-sm font-semibold text-slate-700 hover:text-green-700 transition-colors"
              >
                Log in
              </button>
              <button 
                onClick={() => navigate('/login')}
                className="bg-green-700 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-green-800 transition-all shadow-lg shadow-green-700/20"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-slate-900"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-900/30 border border-green-700/50 text-green-400 text-xs font-semibold uppercase tracking-wider mb-6 animate-in fade-in slide-in-from-bottom-4">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            AI Workforce Platform v2.0
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8 animate-in fade-in slide-in-from-bottom-6">
            Scale your workforce <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">without the headcount.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-slate-400 mb-10 animate-in fade-in slide-in-from-bottom-8">
            Deploy intelligent AI agents for Sales, Support, and Operations in minutes. 
            Reduce costs by 80% while operating 24/7.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10">
            <button 
                onClick={() => navigate('/login')}
                className="w-full sm:w-auto px-8 py-4 bg-green-600 text-white rounded-xl font-bold text-lg hover:bg-green-700 transition-all shadow-xl shadow-green-600/20 flex items-center justify-center gap-2"
            >
              Deploy Your First Agent <ArrowRight size={20} />
            </button>
            <button 
                onClick={() => navigate('/login')}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white border border-white/10 rounded-xl font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-sm"
            >
              View Demo
            </button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Why switch to a Digital Workforce?</h2>
            <p className="mt-4 text-lg text-slate-600">Traditional hiring is slow and expensive. Synergy Agents are instant and efficient.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: Clock,
                title: "24/7 Availability",
                desc: "Your agents never sleep, take breaks, or go on vacation. Ensure 100% uptime for your customers."
              },
              {
                icon: Zap,
                title: "Instant Scalability",
                desc: "Handle 10 calls or 10,000 calls simultaneously. Spin up new agents in seconds during peak traffic."
              },
              {
                icon: Shield,
                title: "Consistent Quality",
                desc: "Eliminate human error. Agents follow your exact playbooks, guardrails, and compliance requirements every time."
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-green-700 mb-6">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities / Dashboard Preview */}
      <section id="capabilities" className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
                <div className="lg:w-1/2 space-y-8">
                    <h2 className="text-3xl sm:text-4xl font-bold">Multimodal Intelligence</h2>
                    <p className="text-slate-400 text-lg">
                        Whether you need a friendly voice on the phone or a precise chatbot on your website, our platform handles it all.
                    </p>
                    
                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-lg bg-green-900/50 flex items-center justify-center text-green-400 shrink-0">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-2">Voice Agents</h4>
                                <p className="text-slate-400">Human-like latency (&lt;500ms). Perfect for receptionists, outbound sales, and appointment setting.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                             <div className="w-12 h-12 rounded-lg bg-blue-900/50 flex items-center justify-center text-blue-400 shrink-0">
                                <MessageSquare size={24} />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-2">Chat Agents</h4>
                                <p className="text-slate-400">Embeddable web widgets. Capable of lead qualification, support deflection, and database queries.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                             <div className="w-12 h-12 rounded-lg bg-purple-900/50 flex items-center justify-center text-purple-400 shrink-0">
                                <Globe size={24} />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-2">Knowledge Base</h4>
                                <p className="text-slate-400">Train agents on your PDFs, websites, and internal documents in seconds.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:w-1/2">
                    <div className="relative rounded-2xl bg-slate-800 border border-slate-700 p-2 shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                        <div className="bg-slate-900 rounded-xl overflow-hidden aspect-[4/3] relative">
                             {/* Abstract UI Representation */}
                             <div className="absolute top-0 left-0 w-64 h-full bg-slate-800 border-r border-slate-700 p-4 space-y-4">
                                 <div className="h-8 w-32 bg-slate-700 rounded mb-6"></div>
                                 <div className="h-4 w-full bg-slate-700/50 rounded"></div>
                                 <div className="h-4 w-3/4 bg-slate-700/50 rounded"></div>
                                 <div className="h-4 w-5/6 bg-slate-700/50 rounded"></div>
                             </div>
                             <div className="absolute top-0 right-0 left-64 h-full p-8">
                                 <div className="flex justify-between mb-8">
                                     <div className="h-8 w-48 bg-slate-700 rounded"></div>
                                     <div className="h-8 w-24 bg-green-700 rounded"></div>
                                 </div>
                                 <div className="grid grid-cols-2 gap-4">
                                     <div className="h-32 bg-slate-800 rounded-xl border border-slate-700"></div>
                                     <div className="h-32 bg-slate-800 rounded-xl border border-slate-700"></div>
                                     <div className="h-32 bg-slate-800 rounded-xl border border-slate-700 col-span-2"></div>
                                 </div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-lg text-slate-600">Start small and scale indefinitely.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:max-w-4xl lg:mx-auto gap-8">
            {/* Standard Plan */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-2 bg-green-500"></div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900">Professional</h3>
                <p className="text-slate-500 mt-2">For growing businesses needing immediate automation.</p>
                
                <div className="mt-6 flex items-baseline">
                  <span className="text-5xl font-extrabold text-slate-900">$299</span>
                  <span className="ml-2 text-lg text-slate-500">/agent /month</span>
                </div>

                <ul className="mt-8 space-y-4">
                  {[
                    "Unlimited Conversations",
                    "Voice & Chat Capabilities",
                    "Knowledge Base Integration",
                    "Standard Analytics",
                    "Email Support"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <CheckCircle2 size={20} className="text-green-500 mr-3" />
                      <span className="text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                    onClick={() => navigate('/login')}
                    className="mt-8 w-full py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-colors shadow-lg shadow-green-600/20"
                >
                  Get Started
                </button>
              </div>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 overflow-hidden relative text-white">
              <div className="absolute top-0 left-0 w-full h-2 bg-purple-500"></div>
              <div className="p-8">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-2xl font-bold text-white">Enterprise</h3>
                        <p className="text-slate-400 mt-2">For large organizations scaling operations.</p>
                    </div>
                    <span className="bg-purple-500/20 text-purple-300 text-xs font-bold px-3 py-1 rounded-full border border-purple-500/30">
                        10+ AGENTS
                    </span>
                </div>
                
                <div className="mt-6 flex items-baseline">
                  <span className="text-4xl font-extrabold text-white">Contact Us</span>
                </div>
                <p className="text-slate-400 text-sm mt-2">Volume discounts applied automatically.</p>

                <ul className="mt-8 space-y-4">
                  {[
                    "Dedicated Infrastructure",
                    "Custom SLA & Uptime Guarantees",
                    "Priority 24/7 Support",
                    "Custom Integrations & webhooks",
                    "White-label options"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <CheckCircle2 size={20} className="text-purple-400 mr-3" />
                      <span className="text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="mt-8 w-full py-4 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-100 transition-colors">
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                    <div className="flex items-center gap-2 font-bold text-xl text-white mb-4">
                        <div className="w-8 h-8 bg-green-700 rounded-lg flex items-center justify-center text-white">
                            <span className="text-lg">S</span>
                        </div>
                        Synergy Agents
                    </div>
                    <p className="max-w-sm">
                        Empowering businesses with the next generation of digital workers. Scalable, intelligent, and always on.
                    </p>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-4">Platform</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-green-400">Agents</a></li>
                        <li><a href="#" className="hover:text-green-400">Integrations</a></li>
                        <li><a href="#" className="hover:text-green-400">Pricing</a></li>
                        <li><a href="#" className="hover:text-green-400">Security</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-4">Company</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-green-400">About Us</a></li>
                        <li><a href="#" className="hover:text-green-400">Careers</a></li>
                        <li><a href="#" className="hover:text-green-400">Contact</a></li>
                        <li><a href="#" className="hover:text-green-400">Privacy Policy</a></li>
                    </ul>
                </div>
            </div>
            <div className="mt-12 pt-8 border-t border-slate-800 text-sm text-center">
                © {new Date().getFullYear()} Synergy Agents Inc. All rights reserved.
            </div>
        </div>
      </footer>
    </div>
  );
};
