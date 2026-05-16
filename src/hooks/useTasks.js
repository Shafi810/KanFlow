import { useState, useEffect, useCallback } from "react";
import { initialTasks } from "../data/initialTasks";

export const useTasks = () => {
  // Load initial tasks from local storage if available, otherwise fallback to mock data
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("kanban-tasks");
      return saved ? JSON.parse(saved) : initialTasks;
    } catch (error) {
      console.error("Failed parsing kanban tasks from localStorage:", error);
      return initialTasks;
    }
  });

  const [filterPriority, setFilterPriority] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null); // Hook provision for future edits

  // Sync state mutation events directly into the storage layer
  useEffect(() => {
    localStorage.setItem("kanban-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Action: Insert new task payload into workflow pipeline
  const addTask = useCallback((taskData) => {
    const newTask = {
      ...taskData,
      id: crypto.randomUUID(),
      column: "todo" // Fallback to ensure all user items land inside the ingestion backlog
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
  }, []);

  // Action: Filter out target tasks entirely from structural tracking state
  const deleteTask = useCallback((id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }, []);

  // Action: Basic manual state movement modifier
  const moveTask = useCallback((taskId, newColumn) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, column: newColumn } : task
      )
    );
  }, []);

  // Action: Core @dnd-kit callback handler resolving target landing drop zones
  const updateTaskColumn = useCallback((activeId, overId) => {
    if (!activeId || !overId) return;

    setTasks((prevTasks) => {
      // Find the dragged card context
      const draggedTask = prevTasks.find((t) => t.id === activeId);
      if (!draggedTask) return prevTasks;

      // Scenario A: Dropping direct over structural Container Lane IDs
      const standardColumns = ["todo", "inprogress", "done"];
      if (standardColumns.includes(overId)) {
        if (draggedTask.column === overId) return prevTasks; // No column transition occurred
        return prevTasks.map((task) =>
          task.id === activeId ? { ...task, column: overId } : task
        );
      }

      // Scenario B: Dropping relative to adjacent active task element nodes
      const targetTask = prevTasks.find((t) => t.id === overId);
      if (!targetTask) return prevTasks;

      // Extract target task column context and bind active element column alignment
      if (draggedTask.column === targetTask.column) return prevTasks; // Handled internally via SortableContext components later
      
      return prevTasks.map((task) =>
        task.id === activeId ? { ...task, column: targetTask.column } : task
      );
    });
  }, []);

  // Structural selector query utility with runtime sorting/filtering parameters
  const getTasksByColumn = useCallback((column) => {
    return tasks.filter((task) => {
      const matchColumn = task.column === column;
      const matchPriority = filterPriority === "all" || task.priority === filterPriority;
      return matchColumn && matchPriority;
    });
  }, [tasks, filterPriority]);

  return {
    // Structural state slices
    tasks,
    filterPriority,
    setFilterPriority,
    isModalOpen,
    setIsModalOpen,
    editingTask,
    setEditingTask,

    // Structural mutation modifiers
    addTask,
    deleteTask,
    moveTask,
    updateTaskColumn,
    getTasksByColumn
  };
};