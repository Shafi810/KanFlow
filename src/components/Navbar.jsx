
import { FaThLarge, FaPlus } from 'react-icons/fa';

export default function Navbar({ onAddTask, totalTasksCount = 0 }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#0a0a0f] border-b border-[#1f1f2e] px-6 flex items-center justify-between">
      <div className="flex items-center">
        <FaThLarge className="text-[#6366f1]" size="1.4rem" />
        <span className="text-white font-bold text-xl ml-3 tracking-tight">KanFlow</span>
        <span className="ml-2 px-2 py-0.5 text-xs font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/30 rounded-full">
          Beta
        </span>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-gray-500 text-sm font-medium">
          {totalTasksCount} {totalTasksCount === 1 ? 'task' : 'tasks'}
        </span>
        
        <div className="w-[1px] h-5 bg-[#1f1f2e]" />

        <button
          onClick={onAddTask}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer group shadow-sm shadow-indigo-600/10"
        >
          <FaPlus size="0.85rem" />
          <span>Add Task</span>
          
          {/* Opt. 5: Embedded Device Keyboard Command Hint Indicator */}
          <kbd className="hidden sm:inline-flex items-center justify-center bg-black/20 text-[10px] font-bold rounded px-1.5 h-5 min-w-[18px] border border-white/10 ml-1 text-indigo-300 group-hover:border-white/20 transition-colors">
            N
          </kbd>
        </button>
      </div>
    </header>
  );
}