import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/api';
import './css/Dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();

  // =====================
  // STATE
  // =====================
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [deadline, setDeadline] = useState('');
  const [activeMenu, setActiveMenu] = useState('dashboard');

  // =====================
  // LOGIN PROTECTION
  // =====================
  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login');
    } else {
      fetchTasks();
    }
  }, []);

  // =====================
  // FETCH TASKS
  // =====================
  const fetchTasks = async () => {
    const res = await API.get('/tasks');
    setTasks(res.data);
  };

  // =====================
  // CREATE TASK
  // =====================
  const addTask = async (e) => {
    e.preventDefault();
    if (!title || !deadline) {
      alert('Lengkapi data');
      return;
    }

    await API.post('/tasks', {
      title,
      deadline,
      completed: false,
    });

    setTitle('');
    setDeadline('');
    fetchTasks();
  };

  // =====================
  // UPDATE STATUS
  // =====================
  const toggleTask = async (task) => {
    await API.put(`/tasks/${task.id}`, {
      completed: !task.completed,
    });
    fetchTasks();
  };

  // =====================
  // DELETE TASK
  // =====================
  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  // =====================
  // LOGOUT
  // =====================
  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  // =====================
  // PROGRESS FUNCTIONS
  // =====================
  const getProgressDetail = (tasks) => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const percentage = total
      ? Math.round((completed / total) * 100)
      : 0;

    return { total, completed, percentage };
  };

  const { total, completed, percentage } = getProgressDetail(tasks);

  // =====================
  // RENDER
  // =====================
  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>TaskManager</h2>
        <ul>
          <li
            className={activeMenu === 'dashboard' ? 'active' : ''}
            onClick={() => setActiveMenu('dashboard')}
          >
            📋 Dashboard
          </li>

          <li
            className={activeMenu === 'progress' ? 'active' : ''}
            onClick={() => setActiveMenu('progress')}
          >
            📊 Progress
          </li>
        </ul>
      </aside>

      {/* MAIN */}
      <main className="main">

        {/* HEADER */}
        <header className="main-header">
          <h3>
            {activeMenu === 'dashboard' ? 'Dashboard' : 'Progress'}
          </h3>
          <button onClick={logout}>Logout</button>
        </header>

        {/* CONTENT */}
        <section className="content">

          {/* =====================
              DASHBOARD PAGE
          ===================== */}
          {activeMenu === 'dashboard' && (
            <>
              {/* FORM */}
              <form className="task-form" onSubmit={addTask}>
                <input
                  type="text"
                  placeholder="Nama tugas"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                />

                <input
                  type="date"
                  value={deadline}
                  onChange={e => setDeadline(e.target.value)}
                />

                <button type="submit">Tambah</button>
              </form>

              {/* TASK LIST */}
              <div className="task-list">
                {tasks.map(task => {
                  const isLate =
                    !task.completed &&
                    new Date(task.deadline) < new Date();

                  return (
                    <div
                      key={task.id}
                      className={`task-card ${task.completed ? 'done' : ''} ${isLate ? 'late' : ''}`}
                    >
                      <div>
                        <h4>{task.title}</h4>
                        <small>Deadline: {task.deadline}</small>
                      </div>

                      <div className="actions">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => toggleTask(task)}
                        />
                        <button onClick={() => deleteTask(task.id)}>🗑</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* =====================
              PROGRESS PAGE
          ===================== */}
          {activeMenu === 'progress' && (
            <div className="progress-box">
              <h4>Progress Tugas</h4>

              <div className="progress-bar">
                <div style={{ width: `${percentage}%` }}></div>
              </div>

              <p>
                {completed} dari {total} tugas selesai
              </p>

              <strong>{percentage}%</strong>
            </div>
          )}

        </section>
      </main>
    </div>
  );
}
