import React from 'react';
import { useDrop } from 'react-dnd';
import TaskCard from './TaskCard';

const Column = ({ title, status, tasks, onTaskDrop, onEditTask, onDeleteTask }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'TASK',
    drop: (item) => onTaskDrop(item.id, status),
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  const getStatusColor = () => {
    switch (status) {
      case 'todo':
        return 'bg-gray-100 border-gray-300';
      case 'doing':
        return 'bg-yellow-50 border-yellow-300';
      case 'done':
        return 'bg-green-50 border-green-300';
      default:
        return 'bg-gray-100';
    }
  };

  const getTitleColor = () => {
    switch (status) {
      case 'todo':
        return 'text-gray-700';
      case 'doing':
        return 'text-yellow-700';
      case 'done':
        return 'text-green-700';
      default:
        return 'text-gray-700';
    }
  };

  return (
    <div
      ref={drop}
      className={`flex-1 min-w-[280px] rounded-lg border ${getStatusColor()} ${
        isOver ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
      }`}
    >
      <div className={`p-4 border-b ${getStatusColor()} rounded-t-lg`}>
        <div className="flex justify-between items-center">
          <h3 className={`font-semibold ${getTitleColor()}`}>{title}</h3>
          <span className="bg-white px-2 py-1 rounded-full text-sm text-gray-600">
            {tasks.length}
          </span>
        </div>
      </div>
      
      <div className="p-4 min-h-[500px] max-h-[calc(100vh-200px)] overflow-y-auto">
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onEdit={() => onEditTask(task)}
            onDelete={onDeleteTask}
          />
        ))}
        {tasks.length === 0 && (
          <div className="text-center py-8 text-gray-400 text-sm">
            No tasks yet
          </div>
        )}
      </div>
    </div>
  );
};

export default Column;