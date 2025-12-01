
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, CheckCircle2, ChevronRight, Layout, LineChart, Target, Building2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Onboarding = () => {
    const navigate = useNavigate();
    const { currentClient, updateClientProfile } = useAuth();
    const [step, setStep] = useState(1);
    
    // State for collected data
    const [formData, setFormData] = useState({
        industry: '',
        useCase: [] as string[],
        agentType: '',
        successMetric: ''
    });

    const handleNext = () => setStep(step + 1);
    
    const handleComplete = () => {
        // Save the collected data to the client profile via context
        updateClientProfile({
            onboardingComplete: true,
            industry: formData.industry,
            useCase: formData.useCase,
            agentTypePreference: formData.agentType,
            successMetric: formData.successMetric
        });
        navigate('/');
    };

    const toggleUseCase = (uc: string) => {
        const current = formData.useCase;
        if (current.includes(uc)) {
            setFormData({...formData, useCase: current.filter(c => c !== uc)});
        } else {
            setFormData({...formData, useCase: [...current, uc]});
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
                {/* Progress Bar */}
                <div className="h-2 bg-slate-100 w-full">
                    <div 
                        className="h-full bg-green-700 transition-all duration-500 ease-in-out" 
                        style={{ width: `${(step / 4) * 100}%` }}
                    />
                </div>

                <div className="p-8 md:p-12">
                    {/* Header */}
                    <div className="text-center mb-10">
                        <div className="w-12 h-12 bg-green-700 rounded-xl flex items-center justify-center text-white mx-auto mb-4 text-xl font-bold">S</div>
                        <h1 className="text-2xl font-bold text-slate-900">Welcome to Synergy Agents, {currentClient?.name}</h1>
                        <p className="text-slate-500 mt-2">Let's get your workspace set up in just a few steps.</p>
                    </div>

                    {/* Step 1: Industry */}
                    {step === 1 && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-8">
                            <h2 className="text-xl font-semibold text-slate-900 text-center">What industry does your organization belong to?</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {['Technology', 'Retail & E-commerce', 'Healthcare', 'Real Estate', 'Finance', 'Education'].map(ind => (
                                    <button 
                                        key={ind}
                                        onClick={() => setFormData({...formData, industry: ind})}
                                        className={`p-4 rounded-xl border text-sm font-medium transition-all
                                        ${formData.industry === ind ? 'border-green-600 bg-green-50 text-green-700 shadow-sm ring-1 ring-green-600' : 'border-slate-200 hover:border-green-300 hover:bg-slate-50 text-slate-700'}`}
                                    >
                                        {ind}
                                    </button>
                                ))}
                            </div>
                            <div className="flex justify-end pt-4">
                                <button 
                                    onClick={handleNext}
                                    disabled={!formData.industry}
                                    className="px-6 py-3 bg-green-700 text-white rounded-lg font-medium hover:bg-green-800 disabled:opacity-50 flex items-center gap-2"
                                >
                                    Continue <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Use Cases */}
                    {step === 2 && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-8">
                            <h2 className="text-xl font-semibold text-slate-900 text-center">How do you plan to use AI Agents?</h2>
                            <p className="text-center text-slate-500 text-sm -mt-4 mb-4">Select all that apply.</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    { id: 'support', label: 'Customer Support', desc: 'Automate tickets and FAQs' },
                                    { id: 'sales', label: 'Sales & Lead Gen', desc: 'Qualify leads and book meetings' },
                                    { id: 'internal', label: 'Internal Knowledge', desc: 'HR policies and documentation' },
                                    { id: 'voice', label: 'Phone Handling', desc: 'Inbound/Outbound voice calls' }
                                ].map(uc => (
                                    <button 
                                        key={uc.id}
                                        onClick={() => toggleUseCase(uc.id)}
                                        className={`p-4 rounded-xl border text-left transition-all
                                        ${formData.useCase.includes(uc.id) ? 'border-green-600 bg-green-50 ring-1 ring-green-600' : 'border-slate-200 hover:border-green-300 hover:bg-slate-50'}`}
                                    >
                                        <div className={`font-semibold ${formData.useCase.includes(uc.id) ? 'text-green-700' : 'text-slate-900'}`}>{uc.label}</div>
                                        <div className="text-xs text-slate-500 mt-1">{uc.desc}</div>
                                    </button>
                                ))}
                            </div>
                            <div className="flex justify-end pt-4">
                                <button 
                                    onClick={handleNext}
                                    disabled={formData.useCase.length === 0}
                                    className="px-6 py-3 bg-green-700 text-white rounded-lg font-medium hover:bg-green-800 disabled:opacity-50 flex items-center gap-2"
                                >
                                    Continue <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 3: First Agent & Goals */}
                    {step === 3 && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-8">
                            <h2 className="text-xl font-semibold text-slate-900 text-center">Let's define your first success story.</h2>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">What type of agent do you want to build first?</label>
                                    <select 
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-600"
                                        value={formData.agentType}
                                        onChange={e => setFormData({...formData, agentType: e.target.value})}
                                    >
                                        <option value="">Select an agent type...</option>
                                        <option value="chat_support">Chat Support Agent</option>
                                        <option value="voice_receptionist">Voice Receptionist</option>
                                        <option value="sales_bot">Sales Qualifier</option>
                                        <option value="custom">Custom Agent</option>
                                    </select>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">What is your main success metric?</label>
                                    <textarea 
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-600 resize-none"
                                        rows={3}
                                        placeholder="e.g. Reduce support response time by 50%..."
                                        value={formData.successMetric}
                                        onChange={e => setFormData({...formData, successMetric: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end pt-4">
                                <button 
                                    onClick={handleNext}
                                    disabled={!formData.agentType || !formData.successMetric}
                                    className="px-6 py-3 bg-green-700 text-white rounded-lg font-medium hover:bg-green-800 disabled:opacity-50 flex items-center gap-2"
                                >
                                    Finish Setup <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 4: Completion */}
                    {step === 4 && (
                        <div className="text-center animate-in fade-in zoom-in-95 py-8">
                            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle2 size={40} />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-2">You're all set!</h2>
                            <p className="text-slate-500 max-w-md mx-auto mb-8">
                                We've customized your dashboard based on your industry and goals. You're ready to deploy your first agent.
                            </p>
                            <button 
                                onClick={handleComplete}
                                className="px-8 py-3 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 shadow-lg shadow-slate-900/20"
                            >
                                Go to Dashboard
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
