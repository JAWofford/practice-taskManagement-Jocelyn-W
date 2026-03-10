import React from 'react';
import { Link } from "react-router-dom";
import mockTasks from "../data/tasks";

export default function TaskList() {
  return (
    <div className="page-container">
      <div className="card">
        <h2>Task List</h2>

        <ul>
          {mockTasks.map((task) => (
            <li key={task.id}>
              <Link to={`/task/${task.id}`}>{task.title}</Link>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}