/**
 * TaskList Component
 * Renders a responsive grid of TaskCards
 */
import React from 'react';
import TaskCard from '../TaskCard/TaskCard';
import EmptyState from '../EmptyState/EmptyState';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
import './TaskList.css';

const TaskList = ({ tasks, loading, onDeleteTask }) => {
  if (loading) {
    return (
      <div className="task-list__loading">
        <LoadingSpinner message="Loading tasks..." />
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onDelete={onDeleteTask}
        />
      ))}
    </div>
  );
};

export default TaskList;
