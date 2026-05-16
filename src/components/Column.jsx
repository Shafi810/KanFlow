import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { FaPlus } from 'react-icons/fa';
import TaskCard from './TaskCard';
import EmptyColumn from './EmptyColumn';

export default function Column({ column, tasks, onDeleteTask, onAddTask }) {
  // Bind this column element drop tracking parameters
  const { setNodeRef, isOver } = useDroppable({
    id: column.id
  });

  return (
    <div

      className="w-full flex-1 rounded-2xl p-6 border transition-all duration-300 flex flex-col gap-4 bg-[#0f0f1a]"
      style={{
        borderTop: `3px solid ${column.color}`,
        borderColor: isOver ? `${column.color}66` : '#1f1f2e',
        backgroundColor: isOver ? '#13131f' : '#0f0f1a'
      }}
    >
      {/* Column Header Node Layer */}
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-white font-semibold text-lg tracking-tight">{column.title}</h3>
        <span 
          className="text-xs font-bold rounded-full px-2.5 py-0.5"
          style={{
            backgroundColor: `${column.color}26`, // 15% color opacity
            color: column.color
          }}
        >
          {tasks.length}
        </span>
      </div>

      {/* Droppable Interactive Area Tracking Target Node */}
      <div 
        ref={setNodeRef} 
        className="flex-1 min-h-[300px] flex flex-col gap-3 rounded-xl transition-colors duration-200"
      >
        <SortableContext
          items={tasks.map(t => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.length > 0 ? (
            <div className="flex flex-col gap-3">
              {tasks.map((task) => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onDeleteTask={onDeleteTask} 
                />
              ))}
            </div>
          ) : (
            <EmptyColumn />
          )}
        </SortableContext>
      </div>

      {/* Dynamic Element Creation Trigger Footer Component */}
      <button
        onClick={() => onAddTask(column.id)}
        className="w-full flex items-center justify-center gap-2 border border-dashed border-white/10 rounded-xl py-3 text-gray-400 text-sm font-medium transition-all duration-200 hover:border-white/20 hover:text-white cursor-pointer mt-2"
      >
        <FaPlus size="0.75rem" />
        <span>Add Task</span>
      </button>
    </div>
  );
}
