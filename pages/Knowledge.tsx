
import React, { useState, useRef } from 'react';
import { KNOWLEDGE_BASE } from '../services/mockData';
import { FileText, Link as LinkIcon, Download, Trash2, Search, UploadCloud, CheckCircle, Clock, X, Eye } from 'lucide-react';
import { KnowledgeItem } from '../types';

export const Knowledge = () => {
  const [selectedFile, setSelectedFile] = useState<KnowledgeItem | null>(null);
  const [isAddUrlOpen, setIsAddUrlOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
          alert(`Uploaded ${e.target.files.length} files successfully! (Mock)`);
      }
  };

  const handleAddUrl = (e: React.FormEvent) => {
      e.preventDefault();
      setIsAddUrlOpen(false);
      alert("URL added for crawling! (Mock)");
  };

  return (
    <div className="space-y-6 relative">
       {/* Modals */}
       {isAddUrlOpen && (
           <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
               <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-in fade-in zoom-in-95">
                   <h3 className="text-lg font-bold text-slate-900 mb-4">Add Website Source</h3>
                   <form onSubmit={handleAddUrl} className="space-y-4">
                       <div>
                           <label className="block text-sm font-medium text-slate-700 mb-1">URL</label>
                           <input type="url" required placeholder="https://example.com" className="w-full px-3 py-2 border border-slate-200 rounded-lg" />
                       </div>
                       <div className="flex justify-end gap-3 pt-2">
                           <button type="button" onClick={() => setIsAddUrlOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
                           <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">Add Source</button>
                       </div>
                   </form>
               </div>
           </div>
       )}

       {/* File Preview Sheet */}
       {selectedFile && (
           <>
                <div className="fixed inset-0 bg-black/20 z-40" onClick={() => setSelectedFile(null)}></div>
                <div className="fixed inset-y-0 right-0 w-full max-w-lg bg-white shadow-2xl z-50 animate-in slide-in-from-right duration-300 border-l border-slate-200 flex flex-col">
                    <div className="p-6 border-b border-slate-200 flex justify-between items-start">
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${selectedFile.type === 'url' ? 'bg-indigo-100 text-indigo-600' : 'bg-orange-100 text-orange-600'}`}>
                                {selectedFile.type === 'url' ? <LinkIcon size={24} /> : <FileText size={24} />}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 line-clamp-1">{selectedFile.title}</h3>
                                <p className="text-sm text-slate-500">Last updated {selectedFile.updatedAt}</p>
                            </div>
                        </div>
                        <button onClick={() => setSelectedFile(null)} className="text-slate-400 hover:text-slate-600">
                            <X size={24} />
                        </button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="p-3 bg-slate-50 rounded-lg">
                                <span className="text-slate-500 block text-xs uppercase mb-1">Status</span>
                                <span className={`font-semibold capitalize ${selectedFile.status === 'indexed' ? 'text-green-600' : 'text-yellow-600'}`}>
                                    {selectedFile.status}
                                </span>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-lg">
                                <span className="text-slate-500 block text-xs uppercase mb-1">Size</span>
                                <span className="font-semibold text-slate-900">{selectedFile.size}</span>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-lg col-span-2">
                                <span className="text-slate-500 block text-xs uppercase mb-1">Tags</span>
                                <div className="flex flex-wrap gap-2">
                                    {selectedFile.tags.map(tag => (
                                        <span key={tag} className="px-2 py-1 bg-white border border-slate-200 rounded text-xs text-slate-600">#{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold text-slate-900 mb-2">Content Preview</h4>
                            <div className="w-full h-64 bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400">
                                {selectedFile.type === 'url' ? (
                                    <div className="text-center">
                                        <LinkIcon size={48} className="mx-auto mb-2 opacity-50" />
                                        <p className="text-sm">Web Page Content</p>
                                    </div>
                                ) : (
                                    <div className="text-center">
                                        <FileText size={48} className="mx-auto mb-2 opacity-50" />
                                        <p className="text-sm">Document Preview</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div>
                             <h4 className="font-semibold text-slate-900 mb-2">Extracted Chunks (Mock)</h4>
                             <div className="space-y-3">
                                 <div className="p-3 border border-slate-100 rounded text-sm text-slate-600 bg-slate-50/50">
                                     "...returns are accepted within 30 days of purchase provided the item is in original condition..."
                                 </div>
                                 <div className="p-3 border border-slate-100 rounded text-sm text-slate-600 bg-slate-50/50">
                                     "...for warranty claims, please contact support@acme.com with your order number..."
                                 </div>
                             </div>
                        </div>
                    </div>

                    <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
                        <button className="px-4 py-2 border border-slate-200 bg-white text-slate-700 rounded-lg hover:bg-slate-50 text-sm font-medium">Download</button>
                        <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium">Delete File</button>
                    </div>
                </div>
           </>
       )}

       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Knowledge Base</h1>
          <p className="text-slate-500 mt-1">Manage documents and sources your agents use to learn.</p>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={() => setIsAddUrlOpen(true)}
                className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 font-medium flex items-center gap-2"
            >
                <LinkIcon size={18} /> Add URL
            </button>
            <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                multiple 
                onChange={handleFileUpload} 
            />
            <button 
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2"
            >
                <UploadCloud size={18} /> Upload Files
            </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-200 flex gap-4">
            <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="text" placeholder="Search files..." className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
        </div>

        {/* List */}
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase border-b border-slate-200">
                    <tr>
                        <th className="px-6 py-3 font-semibold w-12">
                            <input type="checkbox" className="rounded border-slate-300" />
                        </th>
                        <th className="px-6 py-3 font-semibold">Name</th>
                        <th className="px-6 py-3 font-semibold">Status</th>
                        <th className="px-6 py-3 font-semibold">Type</th>
                        <th className="px-6 py-3 font-semibold">Size</th>
                        <th className="px-6 py-3 font-semibold">Last Updated</th>
                        <th className="px-6 py-3 font-semibold text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {KNOWLEDGE_BASE.map((item) => (
                        <tr key={item.id} onClick={() => setSelectedFile(item)} className="hover:bg-slate-50/50 group cursor-pointer">
                            <td className="px-6 py-4" onClick={e => e.stopPropagation()}>
                                <input type="checkbox" className="rounded border-slate-300" />
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${item.type === 'url' ? 'bg-indigo-100 text-indigo-600' : 'bg-orange-100 text-orange-600'}`}>
                                        {item.type === 'url' ? <LinkIcon size={18} /> : <FileText size={18} />}
                                    </div>
                                    <span className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">{item.title}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-1.5">
                                    {item.status === 'indexed' && <CheckCircle size={14} className="text-green-500" />}
                                    {item.status === 'processing' && <Clock size={14} className="text-yellow-500" />}
                                    <span className={`text-sm capitalize ${item.status === 'indexed' ? 'text-green-700' : 'text-yellow-700'}`}>
                                        {item.status}
                                    </span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-slate-100 text-slate-600 uppercase">
                                    {item.type}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-500">{item.size}</td>
                            <td className="px-6 py-4 text-sm text-slate-500">{item.updatedAt}</td>
                            <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                        className="p-1.5 hover:bg-slate-100 rounded-md text-slate-500 hover:text-slate-700"
                                        onClick={(e) => { e.stopPropagation(); setSelectedFile(item); }}
                                    >
                                        <Eye size={16} />
                                    </button>
                                    <button className="p-1.5 hover:bg-slate-100 rounded-md text-slate-500 hover:text-slate-700" onClick={e => e.stopPropagation()}>
                                        <Download size={16} />
                                    </button>
                                    <button className="p-1.5 hover:bg-red-50 rounded-md text-slate-500 hover:text-red-600" onClick={e => e.stopPropagation()}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};
