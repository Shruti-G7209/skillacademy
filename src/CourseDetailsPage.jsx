import { FaArrowRight } from 'react-icons/fa';

function CourseDetailsPage({ course, setPage }) {
  return (
    <div className="course-details-page">
      <div className="container">
        <div className="course-details-card">
          <h2>{course.name}</h2>
          <div className="course-info">
            <p><strong>Description:</strong> {course.description}</p>
            <p><strong>Duration:</strong> {course.duration}</p>
            <p><strong>Price:</strong> ₹{course.price}</p>
            <p><strong>Modules:</strong> {course.modules.length}</p>
            <p><strong>Total Assignments:</strong> {course.modules.reduce((acc, m) => acc + m.assignments.length, 0)}</p>
          </div>
          
          <div className="course-modules-preview">
            <h3>Course Content</h3>
            {course.modules.map((module, idx) => (
              <div key={idx} className="module-preview">
                <h4>{module.name}</h4>
                <ul>
                  {module.assignments.map((assignment, aIdx) => (
                    <li key={aIdx}>{assignment.name} - {assignment.questions.length} Questions</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="course-actions">
            <button className="btn" onClick={() => setPage('dashboard')}>
              <FaArrowRight /> Go to Course
            </button>
            <button className="btn" onClick={() => setPage('courses')} style={{ background: 'linear-gradient(135deg, #6c757d 0%, #495057 100%)' }}>
              <FaArrowRight style={{ transform: 'rotate(180deg)' }} /> Back to Courses
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetailsPage;
