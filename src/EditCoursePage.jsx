import { useState } from 'react';
import { FaEdit, FaArrowRight } from 'react-icons/fa';

function EditCoursePage({ course, courses, setCourses, setAdminTab }) {
  const [editingCourse, setEditingCourse] = useState({ ...course });

  const handleUpdate = () => {
    if (!editingCourse.name || !editingCourse.description || !editingCourse.duration || !editingCourse.price) {
      alert('Please fill all fields');
      return;
    }
    setCourses(courses.map(c => c.id === editingCourse.id ? editingCourse : c));
    alert('✅ Course updated successfully!');
    setAdminTab('courses');
  };

  return (
    <div className="course-details-page">
      <div className="container">
        <div className="course-details-card">
          <h2 style={{ color: '#21a1c4', textAlign: 'center', marginBottom: '30px' }}>
            <FaEdit /> Edit Course
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ fontWeight: '700', color: '#334155', marginBottom: '8px', display: 'block' }}>Course Name</label>
              <input
                type="text"
                value={editingCourse.name}
                onChange={e => setEditingCourse({ ...editingCourse, name: e.target.value })}
                placeholder="Course Name"
              />
            </div>

            <div>
              <label style={{ fontWeight: '700', color: '#334155', marginBottom: '8px', display: 'block' }}>Description</label>
              <textarea
                value={editingCourse.description}
                onChange={e => setEditingCourse({ ...editingCourse, description: e.target.value })}
                placeholder="Course Description"
                rows="3"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div>
                <label style={{ fontWeight: '700', color: '#334155', marginBottom: '8px', display: 'block' }}>Duration</label>
                <input
                  type="text"
                  value={editingCourse.duration}
                  onChange={e => setEditingCourse({ ...editingCourse, duration: e.target.value })}
                  placeholder="e.g. 12 weeks"
                />
              </div>
              <div>
                <label style={{ fontWeight: '700', color: '#334155', marginBottom: '8px', display: 'block' }}>Price (₹)</label>
                <input
                  type="number"
                  value={editingCourse.price}
                  onChange={e => setEditingCourse({ ...editingCourse, price: e.target.value })}
                  placeholder="Price"
                />
              </div>
            </div>

            <div>
              <label style={{ fontWeight: '700', color: '#334155', marginBottom: '8px', display: 'block' }}>Video URL</label>
              <input
                type="text"
                value={editingCourse.video}
                onChange={e => setEditingCourse({ ...editingCourse, video: e.target.value })}
                placeholder="YouTube embed URL"
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
            <button className="btn" onClick={handleUpdate}>
              <FaEdit /> Update Course
            </button>
            <button
              className="btn"
              onClick={() => setAdminTab('courses')}
              style={{ background: 'linear-gradient(135deg, #6c757d 0%, #495057 100%)' }}
            >
              <FaArrowRight style={{ transform: 'rotate(180deg)' }} /> Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditCoursePage;
