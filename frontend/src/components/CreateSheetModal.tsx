import { useState } from 'react';
import { X, FileSpreadsheet, Plus } from 'lucide-react';
import type { CreateSheetModalProps } from '@/types/component.types';

export default function CreateSheetModal({ onClose, onCreate, isLoading }: CreateSheetModalProps) {
  const [title, setTitle] = useState('');
  const [rows, setRows] = useState(20);
  const [cols, setCols] = useState(10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate(title || 'Untitled Spreadsheet', rows, cols);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md relative mx-4 animate-in zoom-in-95 duration-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-2 text-gray-800">
            <div className="p-2 bg-green-100 rounded-full text-green-600">
              <Plus className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">Create New Sheet</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Spreadsheet Title</label>
            <div className="relative">
              <input 
                type="text" 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
                value={title} 
                onChange={e => setTitle(e.target.value)} 
                placeholder="Untitled Spreadsheet"
                autoFocus
              />
              <FileSpreadsheet className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rows</label>
              <input 
                type="number" 
                min="1"
                max="1000"
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
                value={rows} 
                onChange={e => setRows(parseInt(e.target.value) || 0)} 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Columns</label>
              <input 
                type="number" 
                min="1"
                max="100"
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
                value={cols} 
                onChange={e => setCols(parseInt(e.target.value) || 0)} 
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2 text-gray-700 font-medium hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isLoading || rows < 1 || cols < 1}
              className={`px-6 py-2 bg-green-600 text-white rounded-lg font-medium shadow-sm hover:shadow hover:bg-green-700 transition-all flex items-center gap-2
                ${(isLoading || rows < 1 || cols < 1) ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              {isLoading ? 'Creating...' : 'Create Sheet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
