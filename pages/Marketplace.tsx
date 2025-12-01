
import React, { useState } from 'react';
import { Search, Filter, Download, Check, ShoppingBag, Calendar, Globe, Shield, Cloud, Heart, Plus } from 'lucide-react';
import { SKILLS } from '../services/mockData';
import { useAuth } from '../context/AuthContext';

export const Marketplace = () => {
    const { currentClient, updateClientProfile } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');

    const installedSkills = currentClient?.installedSkills || [];

    const toggleInstall = (skillId: string) => {
        let newSkills = [...installedSkills];
        if (newSkills.includes(skillId)) {
            newSkills = newSkills.filter(id => id !== skillId);
        } else {
            newSkills.push(skillId);
        }
        updateClientProfile({ installedSkills: newSkills });
    };

    const filteredSkills = SKILLS.filter(skill => {
        const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) || skill.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = filterCategory === 'All' || skill.category === filterCategory;
        return matchesSearch && matchesCategory;
    });

    const categories = ['All', 'Integration', 'Capabilities', 'Compliance', 'Industry'];

    const getIcon = (iconName: string) => {
        switch(iconName) {
            case 'ShoppingBag': return <ShoppingBag size={24} />;
            case 'Calendar': return <Calendar size={24} />;
            case 'Globe': return <Globe size={24} />;
            case 'Shield': return <Shield size={24} />;
            case 'Cloud': return <Cloud size={24} />;
            case 'Heart': return <Heart size={24} />;
            default: return <Cloud size={24} />;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Skill Marketplace</h1>
                    <p className="text-slate-500 mt-1">Supercharge your agents with pre-built skills and integrations.</p>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-none">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search skills..." 
                            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilterCategory(cat)}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                            filterCategory === cat 
                            ? 'bg-slate-900 text-white' 
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSkills.map(skill => {
                    const isInstalled = installedSkills.includes(skill.id);
                    return (
                        <div key={skill.id} className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow flex flex-col h-full">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isInstalled ? 'bg-green-100 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                                    {getIcon(skill.icon)}
                                </div>
                                <span className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-md">
                                    {skill.category}
                                </span>
                            </div>
                            <h3 className="font-bold text-lg text-slate-900 mb-2">{skill.name}</h3>
                            <p className="text-sm text-slate-500 mb-6 flex-1">{skill.description}</p>
                            
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                                <span className="text-xs text-slate-400 font-medium">By {skill.provider}</span>
                                <button 
                                    onClick={() => toggleInstall(skill.id)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${
                                        isInstalled 
                                        ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                                        : 'bg-slate-900 text-white hover:bg-slate-800'
                                    }`}
                                >
                                    {isInstalled ? (
                                        <><Check size={16} /> Installed</>
                                    ) : (
                                        <><Plus size={16} /> Install</>
                                    )}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
