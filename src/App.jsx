import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRocket } from 'react-icons/fa';
import { useTasks } from './hooks/useTasks';
import Navbar from './components/Navbar';
import FilterBar from './components/FilterBar';
import KanbanBoard from './components/KanbanBoard';
import AddTaskModal from './components/AddTaskModal';

export default function App() {
  const {
    tasks,
    filterPriority,
    setFilterPriority,
    isModalOpen,
    setIsModalOpen,
    addTask,
    deleteTask,
    updateTaskColumn
    // FIXED: Unused 'getTasksByColumn' function removed from here to clear ESLint error
  } = useTasks();

  const [isLoading, setIsLoading] = useState(true);
  const [targetModalColumn, setTargetModalColumn] = useState('todo');

  // Opt. 10: Sync browser layout header title on initial load
  useEffect(() => {
    document.title = "KanFlow | Task Board";
  }, []);

  // Opt. 5: Register document-wide key tracker targeting 'N' character inputs
  useEffect(() => {
    const handleKeyDown = (event) => {
      const activeNode = document.activeElement?.tagName;
      if (activeNode === 'INPUT' || activeNode === 'TEXTAREA' || document.activeElement?.isContentEditable) {
        return; // Ignore execution sequences if the active context is focused on form field entries
      }

      if (event.key?.toLowerCase() === 'n') {
        event.preventDefault();
        setTargetModalColumn('todo');
        setIsModalOpen(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [setIsModalOpen]);

  // Opt. 1 & 7: Emulate network simulation load pipelines before mounting workspaces
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Opt. 2: Compute priority segmentation metrics dynamically
  const taskCounts = useMemo(() => {
    return {
      all: tasks.length,
      high: tasks.filter(t => t.priority === 'high').length,
      medium: tasks.filter(t => t.priority === 'medium').length,
      low: tasks.filter(t => t.priority === 'low').length,
    };
  }, [tasks]);

  // Helper callback invocation to manage open modal column overrides cleanly
  const handleOpenModalForColumn = (columnId = 'todo') => {
    setTargetModalColumn(columnId);
    setIsModalOpen(true);
  };

  // Opt. 6: Evaluate structural context density boundaries
  const isEntireBoardEmpty = tasks.length === 0;

  return (
    <div className="bg-[#0a0a0f] min-h-screen text-[#f1f1f1] selection:bg-indigo-500/30 overflow-x-hidden relative">
      <AnimatePresence mode="wait">
        {isLoading ? (
          /* Global Loader Screen Backdrop State Layer */
          <motion.div
            key="global-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#0a0a0f] z-50 flex items-center justify-center flex-col gap-4"
          >
            <div className="w-10 h-10 border-2 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
            <span className="text-gray-500 text-xs font-semibold tracking-widest uppercase">Initializing Interface...</span>
          </motion.div>
        ) : (
          /* Primary Board Interface View Grid Node */
          <motion.div
            key="app-workspace"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col w-full"
          >
            {/* Top Frame Structural Control Columns */}
            <Navbar 
              onAddTask={() => handleOpenModalForColumn('todo')} 
              totalTasksCount={tasks.length} 
            />
            
            <div className="pt-16 flex flex-col w-full">
              <FilterBar 
                filterPriority={filterPriority}
                setFilterPriority={setFilterPriority}
                taskCounts={taskCounts}
              />

              {isEntireBoardEmpty ? (
                /* Opt. 6: Core Empty Workspace Micro-interaction View */
                <div className="flex-1 flex flex-col items-center justify-center p-12 text-center min-h-[calc(100vh-12rem)]">
                  <FaRocket className="text-gray-800 text-6xl mb-4 animate-pulse" />
                  <h2 className="text-xl font-bold text-gray-400 tracking-tight">Your board is empty</h2>
                  <p className="text-sm text-gray-600 mt-1 max-w-sm">
                    Press <kbd className="bg-white/5 border border-white/10 px-1.5 py-0.5 rounded text-indigo-400 text-xs font-mono shadow-sm mx-1">N</kbd> anywhere to provision your first roadmap deliverable.
                  </p>
                  <button
                    onClick={() => handleOpenModalForColumn('todo')}
                    className="mt-6 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer shadow-md shadow-indigo-600/10"
                  >
                    Get Started
                  </button>
                </div>
              ) : (
                /* Main Column Dropzone Workspace Grid Frame */
                <KanbanBoard 
                  tasks={tasks}
                  moveTask={() => {}} // Controlled explicitly via internal handleDragEnd updateTaskColumn structures
                  updateTaskColumn={updateTaskColumn}
                  filterPriority={filterPriority}
                  onDeleteTask={deleteTask}
                  onAddTask={handleOpenModalForColumn}
                />
              )}
            </div>

            {/* Application Level Injection Overlay Modal Layout Engine */}
            <AddTaskModal 
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              onAddTask={addTask}
              defaultColumn={targetModalColumn}
              key={targetModalColumn} // Safe reset key optimization
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}