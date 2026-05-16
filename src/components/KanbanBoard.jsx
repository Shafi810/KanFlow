import { useState } from 'react';
import { 
  DndContext, 
  closestCorners, 
  DragOverlay, 
  useSensor, 
  useSensors, 
  PointerSensor, 
  KeyboardSensor 
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { AnimatePresence } from 'framer-motion';
import Column from './Column';
import TaskCard from './TaskCard';

export default function KanbanBoard({ 
  tasks, 
  updateTaskColumn, 
  filterPriority, 
  onDeleteTask, 
  onAddTask 
}) {
  const [activeTask, setActiveTask] = useState(null);

  // Setup specialized sensors with activation constraints
  // Pointer distance constraint clicks ko blocks hone se bachata hai (buttons are responsive now)
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 }
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Core Column Channel Definitions
  const columns = [
    { id: "todo", title: "To Do", color: "#6366f1" },
    { id: "inprogress", title: "In Progress", color: "#f59e0b" },
    { id: "done", title: "Done", color: "#10b981" }
  ];

  // Drag start callback
  const handleDragStart = (event) => {
    const { active } = event;
    const task = tasks.find(t => t.id === active.id);
    if (task) {
      setActiveTask(task);
    }
  };

  // Drag end callback with cross-column sorting compatibility
  const handleDragEnd = (event) => {
    const { active, over } = event;
    
    if (!over) {
      setActiveTask(null);
      return;
    }

    const activeId = active.id;
    const overId = over.id;

    // Agar overId khud ek column ID hai (jaise empty column par target drop hua)
    let targetColumn = overId;

    // Agar overId kisi task card ki ID hai, to us card ki parent column find karein
    const targetTask = tasks.find(t => t.id === overId);
    if (targetTask) {
      targetColumn = targetTask.column;
    }

    // Task ki column update call invoke karein
    updateTaskColumn(activeId, targetColumn);
    setActiveTask(null);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners} // closestCorners use kiya empty zones collision improve karne ke liye
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="pt-20 p-6 flex flex-col md:flex-row gap-5 items-start overflow-x-auto min-h-[calc(100vh-4rem)] w-full select-none">
        {columns.map((column) => {
          // Priority filtering if applicable, otherwise normal mapping
          let columnTasks = tasks.filter(t => t.column === column.id);
          if (filterPriority && filterPriority !== 'all') {
            columnTasks = columnTasks.filter(t => t.priority === filterPriority);
          }

          return (
            <Column
              key={column.id}
              column={column}
              tasks={columnTasks}
              onDeleteTask={onDeleteTask}
              onAddTask={onAddTask}
            />
          );
        })}
      </div>

      {/* Floating Smooth Drag Layer Integration */}
      <DragOverlay dropAnimation={{
        duration: 200,
        easing: 'cubic-bezier(0.18, 0.89, 0.32, 1.28)',
      }}>
        <AnimatePresence>
          {activeTask ? (
            <div className="opacity-90 scale-105 -rotate-1 cursor-grabbing selection:bg-transparent transition-transform duration-75 shadow-2xl rounded-2xl">
              {/* Passing absolute fallback props so overlay stays visually pristine while flying */}
              <TaskCard task={activeTask} onDeleteTask={onDeleteTask} />
            </div>
          ) : null}
        </AnimatePresence>
      </DragOverlay>
    </DndContext>
  );
}