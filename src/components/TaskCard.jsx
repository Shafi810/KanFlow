
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import { FaTrash, FaGripVertical, FaCalendar } from 'react-icons/fa';
import PriorityBadge from './PriorityBadge';

export default function TaskCard({ task, onDeleteTask, isOverlay = false }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: sortIsDragging
  } = useSortable({ id: task.id });

  // Compute transform position adjustments safely
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    // Hide original element node location when sorting to highlight the drag overlay cleanly
    opacity: sortIsDragging && !isOverlay ? 0 : 1
  };

  // Safe window confirmation wrapper handler
  const handleDeleteClick = (e) => {
    e.stopPropagation(); // Avoid triggering any container drop events on action click
    if (window.confirm("Delete this task?")) {
      onDeleteTask(task.id);
    }
  };

  // Helper calculation to check if due date is older than today
  const isPastDue = () => {
    if (!task.dueDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const targetDate = new Date(task.dueDate);
    return targetDate < today;
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, y: -10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={`group relative flex flex-col p-4 rounded-xl border select-none transition-all duration-200 ${
        isOverlay
          ? 'bg-[#1e1e34] border-indigo-500/50 shadow-2xl scale-105 cursor-grabbing'
          : 'bg-[#1a1a2e] border-[#2a2a3e] hover:border-indigo-500/30 hover:bg-[#1e1e34] cursor-grab active:cursor-grabbing'
      }`}
    >
      {/* Row 1: Badges & Controls Header Section */}
      <div className="flex items-start justify-between w-full">
        <PriorityBadge priority={task.priority} />
        
        {/* Delete action wrapper button node - visible only on parent hover */}
        {!isOverlay && (
          <button
            onClick={handleDeleteClick}
            className="text-gray-700 hover:text-red-400 p-1 rounded-md hover:bg-white/5 transition-colors duration-150 cursor-pointer opacity-0 group-hover:opacity-100 focus:opacity-100"
            title="Delete task"
          >
            <FaTrash size="0.8rem" />
          </button>
        )}
      </div>

      {/* Row 2: Title Block and Drag Grip */}
      <div className="mt-3 flex items-start justify-between gap-2" {...listeners} {...attributes}>
        <h4 className="text-white font-semibold text-sm leading-snug tracking-tight flex-1">
          {task.title}
        </h4>
        <div className="text-gray-600 self-center flex-shrink-0 cursor-inherit">
          <FaGripVertical size="0.75rem" />
        </div>
      </div>

      {/* Row 3: Technical Description Paragraph Line */}
      <p className="mt-2 text-gray-500 text-xs leading-relaxed line-clamp-2">
        {task.description}
      </p>

      {/* Row 4: Category Tags & Calendaring Timestamps */}
      <div className="mt-3 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex flex-wrap gap-1">
          {task.tags?.map((tag, index) => (
            <span
              key={`${tag}-${index}`}
              className="bg-white/5 text-gray-400 text-[10px] font-medium rounded-md px-2 py-0.5 tracking-wide"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className={`flex items-center gap-1.5 text-xs font-medium flex-shrink-0 ${
          isPastDue() ? 'text-red-400' : 'text-gray-600'
        }`}>
          <FaCalendar size="0.7rem" />
          <span>{task.dueDate || 'No date'}</span>
        </div>
      </div>

      {/* Row 5: Decorative Progress Wireframe Track */}
      <div className="mt-3 w-full bg-white/5 rounded-full h-0.5 overflow-hidden">
        <div 
          className={`h-full rounded-full ${isOverlay ? 'bg-indigo-400 w-1/2' : 'bg-indigo-500/40 w-1/3'}`} 
        />
      </div>
    </motion.div>
  );
}