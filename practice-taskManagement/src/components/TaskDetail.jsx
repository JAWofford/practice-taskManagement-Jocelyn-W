import React from 'react';
import { useParams, Link } from 'react-router-dom';
import mockTasks from "../data/tasks";

export default function TaskDetail() {
const { id } = useParams();
const task = mockTasks.find((task)=>task.id === Number(id) );
//edge case handling
    if (!task) {
        return (
            <div>
                <p>Task not found.</p>
                <Link to="/">Back to Tasks</Link>
            </div>
        )
    }

  return (
    <div className="page-container">
    <div className="card">
        <h3>Task Detail</h3>
        <h1>{task.title}</h1>
        <p>{task.description}</p>
        <Link to="/" className="back-link">Back to Tasks</Link>
    </div>
    </div>
  )
}