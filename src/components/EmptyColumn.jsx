
import { FaRegClipboard, FaPlus } from 'react-icons/fa';

export default function EmptyColumn({ onAddTask }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 px-5 text-center border-2 border-dashed border-white/5 rounded-xl bg-white/[0.01]">
      {/* Icon Layout Frame */}
      <div className="text-gray-700 mb-3">
        <FaRegClipboard size="2.5rem" className="mx-auto" />
      </div>

      {/* Primary Structural Messaging Labels */}
      <h5 className="text-gray-500 text-sm font-medium">No tasks here</h5>
      <p className="text-gray-600 text-xs mt-1">Add a task to get started</p>

      {/* Embedded Action Button Element */}
      <button
        onClick={onAddTask}
        className="inline-flex items-center gap-1.5 text-indigo-500 hover:text-indigo-400 text-xs font-semibold mt-4 py-1 px-2.5 rounded-lg hover:bg-indigo-500/5 transition-all duration-200 cursor-pointer"
      >
        <FaPlus size="0.65rem" />
        <span>Add Task</span>
      </button>
    </div>
  );
}