import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';

export default function AddTaskModal({ isOpen, onClose, onAddTask, defaultColumn = "todo" }) {
  // Direct defaults are used here since the key reset handles re-initialization
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [column, setColumn] = useState(defaultColumn);
  const [dueDate, setDueDate] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const processedTags = tags
      ? tags.split(',').map(t => t.trim()).filter(t => t !== '')
      : [];

    onAddTask({
      title: title.trim(),
      description: description.trim(),
      priority,
      column,
      dueDate,
      tags: processedTags
    });

    // Reset fields back to standard states
    setTitle('');
    setDescription('');
    setPriority('medium');
    setColumn(defaultColumn);
    setDueDate('');
    setTags('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur Portal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 cursor-pointer"
          />

          {/* Modal Centered Control Sheet Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: '-50%', y: '-40%' }}
            animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
            exit={{ opacity: 0, scale: 0.95, x: '-50%', y: '-40%' }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed top-1/2 left-1/2 w-[480px] max-w-[90vw] bg-[#0f0f1a] border border-white/10 rounded-2xl p-7 z-50 text-white shadow-2xl overflow-y-auto max-h-[95vh]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between">
              <h3 className="text-white font-bold text-lg tracking-tight">Add New Task</h3>
              <button
                type="button"
                onClick={onClose}
                className="text-gray-500 hover:text-white transition-colors duration-150 cursor-pointer"
              >
                <FaTimes size="1.1rem" />
              </button>
            </div>

            {/* Interactive Data Intake Elements */}
            <form onSubmit={handleSubmit} className="space-y-4 mt-6">
              {/* Field 1: Task Title */}
              <div className="flex flex-col gap-1.5">
                <label className="text-gray-400 text-sm font-medium">Title <span className="text-red-400">*</span></label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Fix navigation bug"
                  className="w-full bg-[#1a1a2e] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:border-indigo-500 focus:outline-none transition-colors duration-200"
                />
              </div>

              {/* Field 2: Description */}
              <div className="flex flex-col gap-1.5">
                <label className="text-gray-400 text-sm font-medium">Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What needs to be done?"
                  className="w-full bg-[#1a1a2e] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:border-indigo-500 focus:outline-none transition-colors duration-200 resize-none"
                />
              </div>

              {/* Field 3: Priority Group Selector */}
              <div className="flex flex-col gap-1.5">
                <label className="text-gray-400 text-sm font-medium">Priority</label>
                <div className="flex gap-2 w-full">
                  {['low', 'medium', 'high'].map((p) => {
                    const isActive = priority === p;
                    let activeStyles = "";
                    if (isActive) {
                      if (p === 'low') activeStyles = "bg-green-500/20 border-green-500 text-green-400";
                      if (p === 'medium') activeStyles = "bg-amber-500/20 border-amber-500 text-amber-400";
                      if (p === 'high') activeStyles = "bg-red-500/20 border-red-500 text-red-400";
                    }
                    return (
                      <button
                        type="button"
                        key={p}
                        onClick={() => setPriority(p)}
                        className={`flex-1 py-2 text-sm font-medium rounded-xl border text-center capitalize transition-all duration-200 cursor-pointer ${
                          isActive ? activeStyles : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Field 4: Target Destination Channel Column */}
              <div className="flex flex-col gap-1.5">
                <label className="text-gray-400 text-sm font-medium">Add to</label>
                <div className="flex gap-2 w-full">
                  {[
                    { id: 'todo', label: 'To Do' },
                    { id: 'inprogress', label: 'In Progress' },
                    { id: 'done', label: 'Done' }
                  ].map((col) => {
                    const isActive = column === col.id;
                    return (
                      <button
                        type="button"
                        key={col.id}
                        onClick={() => setColumn(col.id)}
                        className={`flex-1 py-2 text-sm font-medium rounded-xl border text-center transition-all duration-200 cursor-pointer ${
                          isActive 
                            ? "bg-indigo-600/20 border-indigo-500 text-indigo-400" 
                            : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                        }`}
                      >
                        {col.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Field 5: Due Date Picker */}
              <div className="flex flex-col gap-1.5">
                <label className="text-gray-400 text-sm font-medium">Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full bg-[#1a1a2e] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors duration-200 [color-scheme:dark]"
                />
              </div>

              {/* Field 6: Metadata Categorization Tags */}
              <div className="flex flex-col gap-1.5">
                <label className="text-gray-400 text-sm font-medium">Tags (comma separated)</label>
                <input
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="Frontend, Bug, Design"
                  className="w-full bg-[#1a1a2e] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:border-indigo-500 focus:outline-none transition-colors duration-200"
                />
              </div>

              {/* Bottom Footer Operations Panel */}
              <div className="flex gap-3 justify-end pt-2 mt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="border border-white/10 text-gray-400 rounded-xl px-5 py-2.5 text-sm font-medium hover:bg-white/5 transition-colors duration-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!title.trim()}
                  className="bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl px-5 py-2.5 text-sm font-medium hover:bg-indigo-500 transition-colors duration-200 cursor-pointer shadow-lg shadow-indigo-600/10"
                >
                  Add Task
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}