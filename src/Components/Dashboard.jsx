import React, { useEffect, useState } from 'react';
import './LoginDashboard.css';

const statusOptions = ['pending', 'in progress', 'completed'];

const statusColors = {
  pending: '#fbbf24',
  'in progress': '#60a5fa',
  completed: '#22c55e',
};

const Dashboard = ({ onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: '', description: '', status: 'pending' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);

  const fetchTasks = async (searchTerm = '') => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/tasks?search=${encodeURIComponent(searchTerm)}`);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Failed to fetch tasks');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTasks(search);
  }, [search]);

  const handleInputChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);
    try {
      if (editingId) {
        await fetch(`http://localhost:5000/api/tasks/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        });
      } else {
        await fetch('http://localhost:5000/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        });
      }
      setForm({ title: '', description: '', status: 'pending' });
      setEditingId(null);
      fetchTasks(search);
    } catch (err) {
      console.error('Error saving task:', err);
      setError('Failed to save task');
    }
  };

  const handleEdit = task => {
    setForm({ title: task.title, description: task.description, status: task.status });
    setEditingId(task._id);
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete this task?')) return;
    setError(null);
    try {
      await fetch(`http://localhost:5000/api/tasks/${id}`, { method: 'DELETE' });
      fetchTasks(search);
    } catch (err) {
      console.error('Error deleting task:', err);
      setError('Failed to delete task');
    }
  };

  const handleCancelEdit = () => {
    setForm({ title: '', description: '', status: 'pending' });
    setEditingId(null);
  };

  return (
    <>
      <nav className="dashboard-navbar">
        <div className="dashboard-title">
          <span className="dashboard-user-icon">👤</span>
          <h2>Task Dashboard</h2>
        </div>
        <button className="dashboard-logout-btn" onClick={onLogout}>Logout</button>
      </nav>

      <div className="dashboard-bg">
        <div className="dashboard-card">
          <div className="dashboard-search-row">
            <input
              type="text"
              className="dashboard-search"
              placeholder="Search tasks..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <form className="dashboard-form" onSubmit={handleSubmit}>
            <input
              name="title"
              type="text"
              className="dashboard-input"
              placeholder="Task Title"
              value={form.title}
              onChange={handleInputChange}
              required
            />
            <input
              name="description"
              type="text"
              className="dashboard-input"
              placeholder="Description"
              value={form.description}
              onChange={handleInputChange}
            />
            <select
              name="status"
              className="dashboard-input"
              value={form.status}
              onChange={handleInputChange}
            >
              {statusOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
            <button className="dashboard-btn dashboard-btn-primary" type="submit">
              {editingId ? 'Update' : 'Add'}
            </button>
            {editingId && (
              <button className="dashboard-btn dashboard-btn-cancel" type="button" onClick={handleCancelEdit}>
                Cancel
              </button>
            )}
          </form>

          {error && <div className="login-feedback error">{error}</div>}

          <div className="dashboard-table-wrapper">
            <div className="dashboard-table-container">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Date</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={6} style={{ textAlign: 'center', padding: 24 }}>Loading...</td>
                    </tr>
                  ) : tasks.length === 0 ? (
                    <tr>
                      <td colSpan={6} style={{ textAlign: 'center', padding: 24 }}>No tasks found.</td>
                    </tr>
                  ) : tasks.map((task, index) => (
                    <tr key={task._id} className={editingId === task._id ? 'dashboard-row-editing' : ''}>
                      <td style={{ textAlign: 'center' }}>{index + 1}</td>
                      <td>{new Date(task.date_created).toLocaleString()}</td>
                      <td>{task.title}</td>
                      <td>{task.description}</td>
                      <td>
                        <span
                          className="dashboard-status-badge"
                          style={{ background: statusColors[task.status] || '#ddd' }}
                        >
                          {task.status}
                        </span>
                      </td>
                      <td>
                        <button className="dashboard-btn dashboard-btn-edit" onClick={() => handleEdit(task)}>Edit</button>
                        <button className="dashboard-btn dashboard-btn-delete" onClick={() => handleDelete(task._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
