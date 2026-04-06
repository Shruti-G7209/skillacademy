import { FaBook, FaPlay, FaCheckCircle, FaCertificate, FaArrowRight } from 'react-icons/fa';
import { useState } from 'react';
import Certificate from './Certificate';

function UserDashboard({ user, users, setUsers, setUser }) {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [answers, setAnswers] = useState({});
  const [showCertificate, setShowCertificate] = useState(false);

  if (!user.enrolledCourses || user.enrolledCourses.length === 0) {
    return (
      <div className="user-page">
        <div className="container">
          <h2>My Dashboard</h2>
          <div className="card">
            <h3>No Courses Enrolled</h3>
            <p>Please enroll in a course to start learning!</p>
          </div>
        </div>
      </div>
    );
  }

  const markVideoWatched = (courseId) => {
    const updatedUsers = users.map(u => {
      if (u.email === user.email) {
        const updatedCourses = u.enrolledCourses.map(ec => {
          if (ec.courseId === courseId) {
            return { ...ec, videoWatched: true };
          }
          return ec;
        });
        return { ...u, enrolledCourses: updatedCourses };
      }
      return u;
    });
    setUsers(updatedUsers);
    setUser(updatedUsers.find(u => u.email === user.email));
    alert('✅ Video marked as watched!');
  };

  const submitAssignment = (courseId, moduleIndex, assignmentIndex) => {
    const course = user.enrolledCourses.find(ec => ec.courseId === courseId);
    const assignment = course.modules[moduleIndex].assignments[assignmentIndex];
    
    let correct = 0;
    assignment.questions.forEach((q, qIndex) => {
      if (answers[qIndex] === q.correct) {
        correct++;
      }
    });

    const percentage = (correct / assignment.questions.length) * 100;
    
    if (percentage < 50) {
      alert(`❌ Score: ${correct}/${assignment.questions.length} (${percentage.toFixed(0)}%)\nYou need at least 50% to pass. Try again!`);
      setAnswers({});
      return;
    }

    const updatedUsers = users.map(u => {
      if (u.email === user.email) {
        const updatedCourses = u.enrolledCourses.map(ec => {
          if (ec.courseId === courseId) {
            const updatedModules = ec.modules.map((m, mIdx) => {
              if (mIdx === moduleIndex) {
                const updatedAssignments = m.assignments.map((a, aIdx) => {
                  if (aIdx === assignmentIndex) {
                    return { ...a, completed: true, score: correct };
                  }
                  return a;
                });
                return { ...m, assignments: updatedAssignments };
              }
              return m;
            });
            return { ...ec, modules: updatedModules };
          }
          return ec;
        });
        return { ...u, enrolledCourses: updatedCourses };
      }
      return u;
    });

    setUsers(updatedUsers);
    setUser(updatedUsers.find(u => u.email === user.email));
    alert(`✅ Assignment Completed! Score: ${correct}/${assignment.questions.length} (${percentage.toFixed(0)}%)`);
    setSelectedAssignment(null);
    setAnswers({});
  };

  const checkAllCompleted = (course) => {
    if (!course.videoWatched) return false;
    if (!course.modules || course.modules.length === 0) return false;
    return course.modules.every(m => 
      m.assignments && m.assignments.length > 0 && m.assignments.every(a => a.completed === true)
    );
  };

  const downloadCertificate = (courseName) => {
    setShowCertificate(courseName);
  };

  return (
    <div className="user-page">
      <div className="container">
        <h2>My Dashboard</h2>
        
        {!showCertificate ? (
          <div className="dashboard-grid">
            {user.enrolledCourses.map((course, courseIdx) => (
              <div key={courseIdx} className="enrolled-course-card">
                <div className="course-header-with-back">
                  <h3><FaBook /> {course.courseName}</h3>
                  <button 
                    className="btn small back-btn" 
                    onClick={() => window.location.reload()}
                    style={{ background: 'linear-gradient(135deg, #6c757d 0%, #495057 100%)' }}
                  >
                    <FaArrowRight style={{ transform: 'rotate(180deg)' }} /> Back
                  </button>
                </div>
                
                {/* Video Section */}
                <div className="video-section">
                  <h4><FaPlay /> Course Video</h4>
                  <iframe
                    width="100%"
                    height="300"
                    src={course.video}
                    title="Course Video"
                    frameBorder="0"
                    allowFullScreen
                  ></iframe>
                  {!course.videoWatched && (
                    <button 
                      className="btn" 
                      onClick={() => markVideoWatched(course.courseId)}
                    >
                      Mark as Watched
                    </button>
                  )}
                  {course.videoWatched && (
                    <p className="success"><FaCheckCircle /> Video Watched</p>
                  )}
                </div>

                {/* Modules */}
                {course.modules.map((module, moduleIdx) => (
                  <div key={moduleIdx} className="module-section">
                    <h4 onClick={() => setSelectedModule(selectedModule === `${courseIdx}-${moduleIdx}` ? null : `${courseIdx}-${moduleIdx}`)}>
                      {module.name} {selectedModule === `${courseIdx}-${moduleIdx}` ? '▼' : '▶'}
                    </h4>
                    
                    {selectedModule === `${courseIdx}-${moduleIdx}` && (
                      <div className="assignments">
                        {module.assignments.map((assignment, assignmentIdx) => (
                          <div key={assignmentIdx} className="assignment-card">
                            <div className="assignment-header">
                              <span>{assignment.name}</span>
                              {assignment.completed ? (
                                <span className="completed"><FaCheckCircle /> Completed ({assignment.score}/{assignment.questions.length})</span>
                              ) : (
                                <button 
                                  className="btn small"
                                  onClick={() => { setSelectedAssignment(`${courseIdx}-${moduleIdx}-${assignmentIdx}`); setAnswers({}); }}
                                >
                                  Start Assignment
                                </button>
                              )}
                            </div>

                            {/* MCQ Questions */}
                            {selectedAssignment === `${courseIdx}-${moduleIdx}-${assignmentIdx}` && !assignment.completed && (
                              <div className="mcq-section">
                                {assignment.questions.map((q, qIdx) => (
                                  <div key={qIdx} className="mcq-question">
                                    <p><strong>Q{qIdx + 1}:</strong> {q.q}</p>
                                    {q.options.map((option, optIdx) => (
                                      <label key={optIdx} className="mcq-option">
                                        <input
                                          type="radio"
                                          name={`${courseIdx}-${moduleIdx}-${assignmentIdx}-q${qIdx}`}
                                          checked={answers[qIdx] === optIdx}
                                          onChange={() => setAnswers({ ...answers, [qIdx]: optIdx })}
                                        />
                                        {option}
                                      </label>
                                    ))}
                                  </div>
                                ))}
                                <button 
                                  className="btn"
                                  onClick={() => submitAssignment(course.courseId, moduleIdx, assignmentIdx)}
                                >
                                  Submit Assignment
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Certificate Button */}
                {checkAllCompleted(course) && (
                  <button 
                    className="btn certificate-btn"
                    onClick={() => downloadCertificate(course.courseName)}
                  >
                    <FaCertificate /> Download Certificate
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <Certificate userName={user.name} courseName={showCertificate} onClose={() => setShowCertificate(false)} />
        )}
      </div>
    </div>
  );
}

export default UserDashboard;
