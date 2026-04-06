import { useState } from 'react';

function PaymentPage({ course, setPage, completeEnrollment }) {
  const [loading, setLoading] = useState(false);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    setLoading(true);

    // Load Razorpay script
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      alert('Failed to load Razorpay. Check your internet connection.');
      setLoading(false);
      return;
    }

    try {
      // Create order from backend
      const response = await fetch('https://lms-backend-g6bj.onrender.com/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: course.price,
          currency: 'INR',
          receipt: `course_${course.id}_${Date.now()}`,
        }),
      });

      const orderData = await response.json();

      if (!orderData.success) {
        alert('Failed to create payment order. Try again.');
        setLoading(false);
        return;
      }

      // Open Razorpay checkout
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Skill Academy',
        description: `Enrollment: ${course.name}`,
        order_id: orderData.orderId,
        handler: async (response) => {
          // Verify payment
          const verifyRes = await fetch('https://lms-backend-g6bj.onrender.com/api/payment/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });

          const verifyData = await verifyRes.json();

          if (verifyData.success) {
            completeEnrollment(course.id);
          } else {
            alert('Payment verification failed. Contact support.');
          }
        },
        prefill: {
          name: '',
          email: '',
          contact: '',
        },
        theme: {
          color: '#21a1c4',
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
      setLoading(false);
    } catch (err) {
      console.error('Payment error:', err);
      alert('Payment failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="card glass" style={{ maxWidth: '500px' }}>
        <h2>Enroll in {course.name}</h2>

        <div style={{ background: '#e8f4fd', padding: '20px', borderRadius: '15px', marginBottom: '25px', border: '2px solid #61dafb' }}>
          <p style={{ color: '#1e293b', margin: '8px 0', fontSize: '16px' }}><strong>Course:</strong> {course.name}</p>
          <p style={{ color: '#1e293b', margin: '8px 0', fontSize: '16px' }}><strong>Duration:</strong> {course.duration}</p>
          <p style={{ color: '#1e293b', margin: '8px 0', fontSize: '16px' }}><strong>Modules:</strong> {course.modules.length}</p>
          <p style={{ color: '#21a1c4', margin: '8px 0', fontSize: '22px', fontWeight: '900' }}>₹{course.price}</p>
        </div>

        <div style={{ background: '#f0fdf4', border: '2px solid #86efac', borderRadius: '12px', padding: '15px', marginBottom: '20px' }}>
          <p style={{ color: '#166534', margin: 0, fontSize: '14px', fontWeight: '600' }}>
            🔒 Secure payment powered by Razorpay. Supports UPI, Cards, Net Banking & Wallets.
          </p>
        </div>

        <button
          className="btn"
          onClick={handlePayment}
          disabled={loading}
          style={{ background: loading ? '#94a3b8' : 'linear-gradient(135deg, #61dafb 0%, #21a1c4 100%)' }}
        >
          {loading ? 'Processing...' : `Pay ₹${course.price}`}
        </button>

        <button
          className="btn"
          onClick={() => setPage('courses')}
          style={{ background: 'linear-gradient(135deg, #6c757d 0%, #495057 100%)' }}
        >
          Back to Courses
        </button>
      </div>
    </div>
  );
}

export default PaymentPage;
