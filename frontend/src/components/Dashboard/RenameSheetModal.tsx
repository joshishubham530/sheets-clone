import { useState } from 'react';
import { X, Pencil } from 'lucide-react';
import type { RenameSheetModalProps } from '@/types/component.types';

export default function RenameSheetModal({ currentTitle, onClose, onRename, isLoading }: RenameSheetModalProps) {
  const [title, setTitle] = useState(currentTitle);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && title !== currentTitle) {
        onRename(title);
    } else {
        onClose();
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm relative mx-4 animate-in zoom-in-95 duration-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-2 text-gray-800">
            <div className="p-2 bg-blue-100 rounded-full text-blue-600">
              <Pencil className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-semibold">Rename Sheet</h3>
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
            <label className="block text-sm font-medium text-gray-700 mb-1">New Title</label>
            <input 
              type="text" 
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              value={title} 
              onChange={e => setTitle(e.target.value)} 
              autoFocus
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2 text-gray-700 font-medium hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isLoading || !title.trim()}
              className={`px-6 py-2 bg-blue-600 text-white rounded-lg font-medium shadow-sm hover:shadow hover:bg-blue-700 transition-all
                ${(isLoading || !title.trim()) ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              {isLoading ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
