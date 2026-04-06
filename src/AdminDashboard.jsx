import { FaBook, FaSignOutAlt, FaCheckCircle, FaCertificate, FaUsers, FaCog, FaChartBar, FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { useState } from 'react';
import EditCoursePage from './EditCoursePage';

function AdminDashboard({ courses, setCourses, users, setUsers, logout }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [newCourse, setNewCourse] = useState({
    name: '',
    description: '',
    duration: '',
    price: ''
  });
  const [editingCourse, setEditingCourse] = useState(null);

  // Show Edit Page
  if (editingCourse) {
    return (
      <EditCoursePage
        course={editingCourse}
        courses={courses}
        setCourses={setCourses}
        setAdminTab={(tab) => { setEditingCourse(null); setActiveTab(tab); }}
      />
    );
  }

  // Predefined YouTube video URLs for courses
  const videoUrls = [
    'https://www.youtube.com/embed/qz0aGYrrlhU',
    'https://www.youtube.com/embed/SqcY0GlETPk',
    'https://www.youtube.com/embed/kqtD5dpn9C8',
    'https://www.youtube.com/embed/W6NZfCO5SIk',
    'https://www.youtube.com/embed/rfscVS0vtbw',
    'https://www.youtube.com/embed/PkZNo7MFNFg'
  ];

  const addCourse = () => {
    if (!newCourse.name || !newCourse.description || !newCourse.duration || !newCourse.price) {
      alert('Please fill all fields');
      return;
    }

    // Assign video URL based on course count
    const videoUrl = videoUrls[courses.length % videoUrls.length];

    const course = {
      id: courses.length + 1,
      name: newCourse.name,
      description: newCourse.description,
      duration: newCourse.duration,
      price: parseInt(newCourse.price),
      video: videoUrl,
      modules: [
        {
          name: 'Module 1',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Sample Question 1?', options: ['Option A', 'Option B', 'Option C'], correct: 0 },
                { q: 'Sample Question 2?', options: ['Option A', 'Option B', 'Option C'], correct: 1 },
                { q: 'Sample Question 3?', options: ['Option A', 'Option B'], correct: 0 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Sample Question 1?', options: ['Option A', 'Option B', 'Option C'], correct: 0 },
                { q: 'Sample Question 2?', options: ['Option A', 'Option B'], correct: 1 },
                { q: 'Sample Question 3?', options: ['Option A', 'Option B', 'Option C'], correct: 2 },
              ]
            }
          ]
        },
        {
          name: 'Module 2',
          assignments: [
            {
              name: 'Assignment 1',
              questions: [
                { q: 'Sample Question 1?', options: ['Option A', 'Option B', 'Option C'], correct: 1 },
                { q: 'Sample Question 2?', options: ['Option A', 'Option B'], correct: 0 },
                { q: 'Sample Question 3?', options: ['Option A', 'Option B', 'Option C'], correct: 2 },
              ]
            },
            {
              name: 'Assignment 2',
              questions: [
                { q: 'Sample Question 1?', options: ['Option A', 'Option B', 'Option C'], correct: 0 },
                { q: 'Sample Question 2?', options: ['Option A', 'Option B'], correct: 1 },
                { q: 'Sample Question 3?', options: ['Option A', 'Option B', 'Option C'], correct: 1 },
              ]
            }
          ]
        }
      ]
    };

    setCourses([...courses, course]);
    setNewCourse({ name: '', description: '', duration: '', price: '' });
    alert('Course added successfully!');
  };

  const deleteCourse = (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      setCourses(courses.filter(c => c.id !== id));
      alert('Course deleted!');
    }
  };

  const deleteUser = (email) => {
    if (email === 'admin@lms.com') {
      alert('Cannot delete admin user!');
      return;
    }
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.email !== email));
      alert('User deleted!');
    }
  };

  return (
    <div className="admin-page">
      {/* Admin Navbar */}
      <div className="admin-navbar">
        <h3><FaCog /> Admin Panel</h3>
        <div className="admin-nav-links">
          <a 
            className={activeTab === 'overview' ? 'active' : ''} 
            onClick={() => setActiveTab('overview')}
          >
            <FaChartBar /> Overview
          </a>
          <a 
            className={activeTab === 'courses' ? 'active' : ''} 
            onClick={() => setActiveTab('courses')}
          >
            <FaBook /> Manage Courses
          </a>
          <a 
            className={activeTab === 'users' ? 'active' : ''} 
            onClick={() => setActiveTab('users')}
          >
            <FaUsers /> Manage Users
          </a>
          <button className="btn small" onClick={logout} style={{ marginLeft: 'auto' }}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      <div className="admin-content">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="container">
            <h2>Dashboard Overview</h2>
            <div className="admin-stats-grid">
              <div className="admin-stat-card">
                <FaBook />
                <h3>{courses.length}</h3>
                <p>Total Courses</p>
              </div>
              <div className="admin-stat-card">
                <FaUsers />
                <h3>{users.length}</h3>
                <p>Total Users</p>
              </div>
              <div className="admin-stat-card">
                <FaCheckCircle />
                <h3>{users.filter(u => u.enrolledCourses?.length > 0).length}</h3>
                <p>Active Students</p>
              </div>
              <div className="admin-stat-card">
                <FaCertificate />
                <h3>
                  {users.reduce((acc, u) => acc + (u.enrolledCourses?.length || 0), 0)}
                </h3>
                <p>Total Enrollments</p>
              </div>
            </div>
          </div>
        )}

        {/* Courses Tab */}
        {activeTab === 'courses' && (
          <div className="container">
            <h2>Manage Courses</h2>
            
            {/* Add Course Form */}
            <div className="admin-form-card">
              <h3><FaPlus /> Add New Course</h3>
              <div className="form-grid">
                <input
                  type="text"
                  placeholder="Course Name"
                  value={newCourse.name}
                  onChange={e => setNewCourse({ ...newCourse, name: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Duration (e.g., 12 weeks)"
                  value={newCourse.duration}
                  onChange={e => setNewCourse({ ...newCourse, duration: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={newCourse.price}
                  onChange={e => setNewCourse({ ...newCourse, price: e.target.value })}
                />
              </div>
              <textarea
                placeholder="Course Description"
                value={newCourse.description}
                onChange={e => setNewCourse({ ...newCourse, description: e.target.value })}
                rows="3"
              ></textarea>
              <button className="btn" onClick={addCourse}>
                <FaPlus /> Add Course
              </button>
            </div>

            {/* Courses List */}
            <div className="admin-table-card">
              <h3>All Courses ({courses.length})</h3>
              <div className="admin-table">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Duration</th>
                      <th>Price</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map(course => (
                      <tr key={course.id}>
                        <td>{course.id}</td>
                        <td>{course.name}</td>
                        <td>{course.duration}</td>
                        <td>₹{course.price}</td>
                        <td>
                          <button className="btn-icon edit" onClick={() => setEditingCourse(course)}>
                            <FaEdit />
                          </button>
                          <button className="btn-icon delete" onClick={() => deleteCourse(course.id)}>
                            <FaTrash />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="container">
            <h2>Manage Users</h2>
            <div className="admin-table-card">
              <h3>All Users ({users.length})</h3>
              <div className="admin-table">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Enrolled Courses</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, idx) => (
                      <tr key={idx}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>
                          <span className={`role-badge ${user.role}`}>
                            {user.role}
                          </span>
                        </td>
                        <td>{user.enrolledCourses?.length || 0}</td>
                        <td>
                          {user.email !== 'admin@lms.com' && (
                            <button className="btn-icon delete" onClick={() => deleteUser(user.email)}>
                              <FaTrash />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
