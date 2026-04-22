import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, CheckCircle, Circle, Archive } from 'lucide-react';

const Dashboard = ({ user }) => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/v1/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTask.title) return;

    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/v1/tasks', newTask, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNewTask({ title: '', description: '' });
      setIsModalOpen(false);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleComplete = async (task) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/v1/tasks/${task.id}`, {
        isCompleted: !task.isCompleted
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/v1/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="flex-between mb-4">
        <h2>
          {user?.role === 'admin' ? 'Company All Tasks (Admin View)' : 'Your Tasks'}
        </h2>
        <button className="btn btn-primary gap-2" onClick={() => setIsModalOpen(true)}>
          <Plus size={20} />
          New Task
        </button>
      </div>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
          Loading tasks...
        </div>
      ) : tasks.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem' }}>
          <Archive size={48} color="var(--text-secondary)" style={{ marginBottom: '1rem', opacity: 0.5 }} />
          <h3 style={{ color: 'var(--text-secondary)' }}>No tasks found. Create one!</h3>
        </div>
      ) : (
        <div className="tasks-grid">
          {tasks.map(task => (
            <div key={task.id} className="task-card">
              <div className="flex-between">
                <h3 className="task-title" style={{ textDecoration: task.isCompleted ? 'line-through' : 'none', color: task.isCompleted ? 'var(--text-secondary)' : 'var(--text-primary)'}}>
                  {task.title}
                </h3>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => toggleComplete(task)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                    {task.isCompleted ? <CheckCircle size={20} color="var(--success)" /> : <Circle size={20} color="var(--text-secondary)" />}
                  </button>
                  <button onClick={() => deleteTask(task.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                    <Trash2 size={20} color="var(--error)" />
                  </button>
                </div>
              </div>
              {task.description && <p className="task-desc">{task.description}</p>}
              <div className="task-meta">
                <span className="badge" style={{ background: task.isCompleted ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.1)', color: task.isCompleted ? 'var(--success)' : 'var(--text-secondary)' }}>
                  {task.isCompleted ? 'Completed' : 'Pending'}
                </span>
                {user?.role === 'admin' && (
                  <span className="badge badge-user">User ID: {task.userId}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
            <h3 className="mb-4" style={{ color: 'var(--text-primary)' }}>Create New Task</h3>
            <form onSubmit={handleCreateTask}>
              <div className="input-group">
                <label className="input-label">Title</label>
                <input 
                  type="text" 
                  className="input-field"
                  value={newTask.title} 
                  onChange={e => setNewTask({...newTask, title: e.target.value})}
                  required 
                  autoFocus
                />
              </div>
              <div className="input-group">
                <label className="input-label">Description (Optional)</label>
                <textarea 
                  className="input-field" 
                  rows="3"
                  value={newTask.description}
                  onChange={e => setNewTask({...newTask, description: e.target.value})}
                ></textarea>
              </div>
              <div className="flex-between mt-4">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
