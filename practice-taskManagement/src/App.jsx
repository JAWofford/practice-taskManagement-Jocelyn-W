
import { Routes, Route, Link } from 'react-router-dom';
import './App.css'
import TaskDetail from "./components/TaskDetail"
import TaskList from "./components/TaskList"

function App() {
  
  return (
    <div>

    <Routes>
     <Route path="/" element={<TaskList />} />
     <Route path="/task/:id" element={<TaskDetail />} />
   </Routes>
    </div>
  )
}

export default App
