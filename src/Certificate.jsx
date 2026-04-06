function Certificate({ userName, courseName, onClose }) {
  const randomBg = Math.random() > 0.5 
    ? 'linear-gradient(135deg, #fef9c3, #e0f2fe)' 
    : 'linear-gradient(135deg, #fce7f3, #ddd6fe)';
  
  const randomBorder = Math.random() > 0.5 ? '#1e3a8a' : '#7c2d12';

  return (
    <div className="certificate-container">
      <div className="certificate" style={{ background: randomBg, border: `8px solid ${randomBorder}` }}>
        <h1>🎓 Certificate of Achievement</h1>
        <p>This certificate is proudly presented to</p>
        <h2>{userName}</h2>
        <p>for successfully completing the course</p>
        <h3>{courseName}</h3>
        <p>Date: {new Date().toLocaleDateString()}</p>
        <p style={{ marginTop: 30, fontStyle: 'italic' }}>Authorized by Skill Academy</p>
        
        <div style={{ marginTop: 40, display: 'flex', gap: 20, justifyContent: 'center' }}>
          <button className="btn small" onClick={() => window.print()}>
            🖨 Print Certificate
          </button>
          <button className="btn small" onClick={onClose}>
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default Certificate;
