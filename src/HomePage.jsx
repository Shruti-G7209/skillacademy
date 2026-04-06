import { FaBook, FaCheckCircle, FaChevronRight, FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaLaptop, FaPlay } from 'react-icons/fa';

function HomePage({ slides, currentSlide, setCurrentSlide, courses, setPage }) {
  const randomCourses = courses.slice(0, 3);

  return (
    <div className="home-page-new">
      {/* Hero Slider */}
      <section className="hero-slider">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{
              backgroundImage: `url(${slide.image})`
            }}
          >
            <div className="slide-content">
              <div className="slide-logo">
                <FaLaptop />
              </div>
              <h1>{slide.title}</h1>
              <p>{slide.subtitle}</p>
              <button className="btn" onClick={() => setPage('courses')}>
                Get Started <FaChevronRight />
              </button>
            </div>
          </div>
        ))}
        <div className="slide-indicators">
          {slides.map((_, index) => (
            <span
              key={index}
              className={index === currentSlide ? 'active' : ''}
              onClick={() => setCurrentSlide(index)}
            ></span>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="featured-section">
        <div className="container">
          <h2>Featured Courses</h2>
          <p className="section-subtitle">Start your learning journey with our top courses</p>
          <div className="featured-grid">
            {randomCourses.map(course => (
              <div key={course.id} className="featured-card">
                <div className="featured-icon">
                  <FaBook />
                </div>
                <h3>{course.name}</h3>
                <p>{course.description}</p>
                <div className="course-meta">
                  <span><FaPlay /> {course.duration}</span>
                  <span>₹{course.price}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="btn view-all-btn" onClick={() => setPage('courses')}>
            View All Courses <FaChevronRight />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>About Skill Academy</h2>
              <p>
                Skill Academy is a comprehensive Learning Management System designed to provide 
                an exceptional online learning experience. Our platform connects students with 
                expert instructors and industry-leading courses.
              </p>
              <p>
                With interactive video lessons, hands-on assignments, and instant feedback, 
                we ensure that every student achieves their learning goals. Our courses are 
                structured with multiple modules and assessments to track your progress.
              </p>
              <div className="features-list">
                <div className="feature-item">
                  <FaCheckCircle />
                  <span>Expert-led video courses</span>
                </div>
                <div className="feature-item">
                  <FaCheckCircle />
                  <span>Interactive MCQ assignments</span>
                </div>
                <div className="feature-item">
                  <FaCheckCircle />
                  <span>Progress tracking & certificates</span>
                </div>
                <div className="feature-item">
                  <FaCheckCircle />
                  <span>24/7 learning access</span>
                </div>
              </div>
            </div>
            <div className="about-stats">
              <div className="stat-card">
                <h3>1000+</h3>
                <p>Active Students</p>
              </div>
              <div className="stat-card">
                <h3>50+</h3>
                <p>Expert Instructors</p>
              </div>
              <div className="stat-card">
                <h3>100+</h3>
                <p>Courses Available</p>
              </div>
              <div className="stat-card">
                <h3>95%</h3>
                <p>Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <h2>Get In Touch</h2>
          <p className="section-subtitle">Have questions? We'd love to hear from you</p>
          <div className="contact-grid">
            <div className="contact-card">
              <FaMapMarkerAlt />
              <h4>Address</h4>
              <p>123 Learning Street, Education City, EC 12345</p>
            </div>
            <div className="contact-card">
              <FaPhone />
              <h4>Phone</h4>
              <p>+91 1234567890</p>
            </div>
            <div className="contact-card">
              <FaEnvelope />
              <h4>Email</h4>
              <p>support@reactlms.com</p>
            </div>
          </div>
          <div className="social-links">
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedin /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024 Skill Academy. All rights reserved.</p>
        <p>Admin Credentials: admin@lms.com / admin123</p>
      </footer>
    </div>
  );
}

export default HomePage;
