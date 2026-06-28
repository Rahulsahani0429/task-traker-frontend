/**
 * Filter Component
 * Status and Priority filter dropdowns
 */
import React from 'react';
import './Filter.css';

const Filter = ({ filters, onFilterChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ [name]: value });
  };

  return (
    <div className="filter">
      {/* Status Filter */}
      <div className="filter__group">
        <label htmlFor="filter-status" className="filter__label">Status</label>
        <select
          id="filter-status"
          name="status"
          className="filter__select"
          value={filters?.status || 'All'}
          onChange={handleChange}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Priority Filter */}
      <div className="filter__group">
        <label htmlFor="filter-priority" className="filter__label">Priority</label>
        <select
          id="filter-priority"
          name="priority"
          className="filter__select"
          value={filters?.priority || 'All'}
          onChange={handleChange}
        >
          <option value="All">All Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>
    </div>
  );
};

export default Filter;
