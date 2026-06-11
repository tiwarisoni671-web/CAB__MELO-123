import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [status, setStatus] = useState({
    submitted: false,
    success: false,
    message: ''
  });

  const [callbackData, setCallbackData] = useState({
    phone: '',
    dept: 'Support Desk',
    time: 'ASAP'
  });
  const [callbackStatus, setCallbackStatus] = useState({ submitted: false, message: '' });

  const [feedback, setFeedback] = useState({
    emoji: '',
    comment: ''
  });
  const [feedbackStatus, setFeedbackStatus] = useState({ submitted: false, success: false, message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({
        submitted: true,
        success: false,
        message: 'Please fill in all required fields (Name, Email, Message).'
      });
      return;
    }

    // Simulate sending message
    setStatus({
      submitted: true,
      success: true,
      message: 'Message sent successfully! Our support executive will contact you within 15 minutes.'
    });

    // Clear form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });

    // Reset status alert after 6 seconds
    setTimeout(() => {
      setStatus({ submitted: false, success: false, message: '' });
    }, 6000);
  };

  const handleCallbackChange = (e) => {
    const { name, value } = e.target;
    setCallbackData(prev => ({ ...prev, [name]: value }));
  };

  const handleCallbackSubmit = (e) => {
    e.preventDefault();
    if (!callbackData.phone) return;
    setCallbackStatus({
      submitted: true,
      message: `Callback request registered! Our agent from ${callbackData.dept} will call you at ${callbackData.phone} within ${callbackData.time === 'ASAP' ? '5 minutes' : 'the selected slot'}.`
    });
    setCallbackData({ phone: '', dept: 'Support Desk', time: 'ASAP' });
    setTimeout(() => setCallbackStatus({ submitted: false, message: '' }), 5000);
  };

  const handleFeedbackEmoji = (emojiVal) => {
    setFeedback(prev => ({ ...prev, emoji: emojiVal }));
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!feedback.emoji) {
      setFeedbackStatus({ submitted: true, success: false, message: 'Please select an emoji rating!' });
      return;
    }
    setFeedbackStatus({
      submitted: true,
      success: true,
      message: 'Feedback submitted anonymously. Thank you for helping us improve MeloCab!'
    });
    setFeedback({ emoji: '', comment: '' });
    setTimeout(() => setFeedbackStatus({ submitted: false, success: false, message: '' }), 5000);
  };

  return (
    <>
      <style>{`
        /* Contact Hero Section */
        .contact-hero-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 50px;
          max-width: 100%;
          margin: 0;
          padding: 80px 8% 50px 8%;
          font-family: sans-serif;
          width: 100%;
          border-bottom: 2px solid #f59e0b; /* Color 3 */
          background-image: linear-gradient(90deg, #0f172a 45%, rgba(15, 23, 42, 0.86) 70%, rgba(15, 23, 42, 0.5) 100%), url('/contact_bg.png');
          background-size: cover;
          background-position: right center;
          background-repeat: no-repeat;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
          box-sizing: border-box;
          transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        .contact-hero-container:hover {
          box-shadow: 0 25px 50px rgba(245, 158, 11, 0.12);
        }

        .contact-hero-content {
          flex: 1.2;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          z-index: 2;
        }

        .contact-badge {
          background-color: #1e293b; /* Color 2 */
          color: #f59e0b; /* Color 3 */
          border: 1px solid #f59e0b;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          margin-bottom: 24px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .contact-title {
          color: #f8fafc; /* Color 4 */
          font-size: 1.8rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 16px;
          letter-spacing: -0.5px;
        }

        .contact-title span {
          color: #f59e0b; /* Color 3 */
        }

        .contact-description {
          color: rgba(248, 250, 252, 0.85);
          font-size: 0.95rem;
          line-height: 1.6;
          max-width: 600px;
          margin-bottom: 28px;
        }

        /* Hero Quick Stats */
        .contact-stats-grid {
          display: flex;
          gap: 30px;
          width: 100%;
          margin-top: 10px;
        }

        .contact-stat-item {
          display: flex;
          flex-direction: column;
          border-left: 3px solid #f59e0b;
          padding-left: 14px;
        }

        .contact-stat-num {
          color: #f59e0b;
          font-size: 1.2rem;
          font-weight: 800;
        }

        .contact-stat-lbl {
          color: rgba(248, 250, 252, 0.6);
          font-size: 11.5px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-top: 2px;
        }

        /* Hero Right Side Cards */
        .contact-hero-cards {
          flex: 0.8;
          display: flex;
          flex-direction: column;
          gap: 16px;
          width: 100%;
          z-index: 2;
        }

        .contact-mini-card {
          background-color: rgba(30, 41, 59, 0.85);
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 8px;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          backdrop-filter: blur(8px);
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          text-align: left;
        }

        .contact-mini-card:hover {
          transform: translateX(-6px) translateY(-2px);
          border-color: #f59e0b;
          box-shadow: 0 6px 15px rgba(245, 158, 11, 0.15);
          background-color: rgba(30, 41, 59, 0.95);
        }

        .contact-mini-icon {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background-color: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #f59e0b;
          flex-shrink: 0;
        }

        .contact-mini-info h4 {
          color: #f8fafc;
          font-size: 13.5px;
          font-weight: 700;
          margin: 0 0 3px 0;
        }

        .contact-mini-info p {
          color: rgba(248, 250, 252, 0.75);
          font-size: 12.5px;
          margin: 0;
        }

        .contact-mini-info a {
          color: #f59e0b;
          text-decoration: none;
          font-weight: 600;
        }

        .contact-mini-info a:hover {
          text-decoration: underline;
        }

        /* ----------------------------------------- */
        /* Lower Content Section */
        .contact-main-section {
          padding: 80px 8%;
          width: 100%;
          background-color: #0f172a; /* Color 1 */
          font-family: sans-serif;
          box-sizing: border-box;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 50px;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        /* Contact Form Styles */
        .contact-form-container {
          background-color: #1e293b; /* Color 2 */
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 40px;
          text-align: left;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .contact-form-title {
          color: #f8fafc;
          font-size: 1.65rem;
          font-weight: 800;
          margin-bottom: 8px;
        }

        .contact-form-subtitle {
          color: rgba(248, 250, 252, 0.65);
          font-size: 13.5px;
          margin-bottom: 30px;
          line-height: 1.45;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }

        .form-group.full-width {
          margin-bottom: 24px;
        }

        .form-label {
          color: rgba(248, 250, 252, 0.85);
          font-size: 12.5px;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .form-label span {
          color: #f59e0b;
        }

        .form-input, .form-textarea {
          background-color: #0f172a; /* Color 1 */
          border: 1px solid rgba(245, 158, 11, 0.2);
          color: #f8fafc;
          padding: 12px 16px;
          border-radius: 6px;
          font-size: 13.5px;
          font-family: sans-serif;
          transition: all 0.3s ease;
          outline: none;
        }

        .form-input:focus, .form-textarea:focus {
          border-color: #f59e0b;
          box-shadow: 0 0 8px rgba(245, 158, 11, 0.25);
        }

        .form-textarea {
          resize: vertical;
          min-height: 120px;
        }

        .submit-btn {
          background-color: #f59e0b;
          color: #0f172a !important;
          border: none;
          padding: 14px 28px;
          font-size: 14px;
          font-weight: 700;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          width: 100%;
          text-align: center;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 20px rgba(245, 158, 11, 0.4);
          background-color: #f8fafc;
          color: #0f172a !important;
        }

        .submit-btn:active {
          transform: translateY(-1px);
        }

        /* Status Alert Styles */
        .status-alert {
          border-radius: 6px;
          padding: 14px 18px;
          margin-bottom: 24px;
          font-size: 13.5px;
          line-height: 1.5;
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }

        .status-alert.success {
          background-color: rgba(245, 158, 11, 0.1);
          border: 1px solid #f59e0b;
          color: #f8fafc;
        }

        .status-alert.error {
          background-color: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #f8fafc;
        }

        .status-icon {
          color: #f59e0b;
          font-weight: bold;
          font-size: 15px;
        }

        .status-icon.error {
          color: #ef4444;
        }

        /* Right Column: Information & Office Map */
        .contact-info-panel {
          display: flex;
          flex-direction: column;
          gap: 30px;
          text-align: left;
        }

        .info-header {
          color: #f8fafc;
          font-size: 1.45rem;
          font-weight: 800;
          margin-top: -20px; /* Pull it more to the upper side */
          margin-bottom: 12px; /* Gap between header and description */
        }

        .info-header span {
          color: #f59e0b;
        }

        .info-text {
          color: rgba(248, 250, 252, 0.7);
          font-size: 14.5px;
          line-height: 1.6;
          margin: 0 0 10px 0; /* Removed negative margin to add gap */
        }

        /* Stylized Interactive Map Card */
        .office-map-card {
          background-color: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 24px;
          position: relative;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          min-height: 250px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
        }

        .office-map-card:hover {
          border-color: #f59e0b;
          box-shadow: 0 12px 24px rgba(245, 158, 11, 0.15);
          transform: translateY(-4px);
        }

        /* Custom stylized grid mesh representing a map */
        .map-grid-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            radial-gradient(circle at 10% 20%, rgba(245, 158, 11, 0.08) 0%, transparent 60%),
            radial-gradient(circle at 80% 70%, rgba(245, 158, 11, 0.08) 0%, transparent 60%),
            linear-gradient(rgba(245, 158, 11, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245, 158, 11, 0.04) 1px, transparent 1px);
          background-size: 100% 100%, 100% 100%, 20px 20px, 20px 20px;
          opacity: 0.85;
          z-index: 1;
        }

        .map-route-line {
          position: absolute;
          width: 130px;
          height: 80px;
          border-top: 2px dashed rgba(245, 158, 11, 0.45);
          border-right: 2px dashed rgba(245, 158, 11, 0.45);
          border-radius: 0 40px 0 0;
          top: 50px;
          left: 50px;
          z-index: 1;
        }

        .map-pin {
          position: absolute;
          top: 40px;
          left: 175px;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: mapPinPulse 2.5s infinite;
        }

        @keyframes mapPinPulse {
          0% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-8px) scale(1.05); }
          100% { transform: translateY(0) scale(1); }
        }

        .map-pin-circle {
          width: 32px;
          height: 32px;
          background-color: #0f172a;
          border: 2px solid #f59e0b;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 12px #f59e0b;
        }

        .map-pin-pulse-bg {
          position: absolute;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 1px solid rgba(245, 158, 11, 0.4);
          animation: mapRadar 2.5s infinite linear;
          z-index: 1;
          pointer-events: none;
        }

        @keyframes mapRadar {
          0% { transform: scale(0.6); opacity: 1; }
          100% { transform: scale(1.8); opacity: 0; }
        }

        .map-location-box {
          position: relative;
          z-index: 3;
          background-color: rgba(15, 23, 42, 0.9);
          border: 1px solid rgba(245, 158, 11, 0.3);
          border-radius: 6px;
          padding: 16px;
          backdrop-filter: blur(4px);
        }

        .map-location-title {
          color: #f59e0b;
          font-size: 13.5px;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .map-location-address {
          color: #f8fafc;
          font-size: 12px;
          line-height: 1.45;
          margin-bottom: 8px;
        }

        .map-coordinate {
          color: rgba(248, 250, 252, 0.5);
          font-family: monospace;
          font-size: 10.5px;
        }

        /* FAQ Snippet on right side */
        .contact-quick-faq {
          background-color: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 26px;
          text-align: left;
        }

        .faq-snippet-title {
          color: #f8fafc;
          font-size: 14.5px;
          font-weight: 700;
          margin: 0 0 12px 0;
          border-bottom: 1px solid rgba(245, 158, 11, 0.15);
          padding-bottom: 8px;
        }

        .faq-snippet-item {
          margin-bottom: 12px;
        }

        .faq-snippet-item:last-child {
          margin-bottom: 0;
        }

        .faq-snippet-q {
          color: #f59e0b;
          font-size: 12.5px;
          font-weight: 700;
          margin-bottom: 3px;
        }

        .faq-snippet-a {
          color: rgba(248, 250, 252, 0.7);
          font-size: 12px;
          line-height: 1.45;
          margin: 0;
        }

        /* ----------------------------------------- */
        /* Responsive Layouts */
        @media (max-width: 1024px) {
          .contact-hero-container {
            flex-direction: column;
            gap: 40px;
            padding: 60px 6%;
            text-align: center;
            background-image: linear-gradient(180deg, rgba(15, 23, 42, 0.94) 50%, rgba(15, 23, 42, 0.98) 100%), url('/contact_bg.png');
            background-position: center center;
          }

          .contact-hero-content {
            align-items: center;
            text-align: center;
            max-width: 100%;
          }

          .contact-title {
            font-size: 2rem;
          }

          .contact-stats-grid {
            justify-content: center;
          }

          .contact-hero-cards {
            max-width: 500px;
            margin: 0 auto;
          }

          .contact-main-section {
            padding: 60px 6%;
          }

          .contact-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        @media (max-width: 600px) {
          .form-row {
            grid-template-columns: 1fr;
            gap: 0px;
          }

          .contact-stats-grid {
            flex-direction: column;
            gap: 15px;
            align-items: center;
          }

          .contact-stat-item {
            border-left: none;
            border-top: 2px solid #f59e0b;
            padding-left: 0;
            padding-top: 8px;
            width: 120px;
          }

          .contact-form-container {
            padding: 24px;
          }
        }

        /* ----------------------------------------- */
        /* Section 1: City Offices Grid */
        .cities-section {
          background-color: #1e293b;
          padding: 80px 8%;
          text-align: center;
          border-top: 1.5px solid rgba(245, 158, 11, 0.15);
          border-bottom: 1.5px solid rgba(245, 158, 11, 0.15);
        }
        .cities-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          max-width: 1200px;
          margin: 40px auto 0 auto;
        }
        .city-card {
          background-color: #0f172a;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 10px;
          padding: 24px;
          text-align: left;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        .city-card:hover {
          transform: translateY(-5px);
          border-color: #f59e0b;
          box-shadow: 0 10px 20px rgba(245, 158, 11, 0.15);
        }
        .city-name {
          color: #f8fafc;
          font-size: 1.15rem;
          font-weight: 700;
          margin: 0 0 12px 0;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .city-name span {
          color: #f59e0b;
        }
        .city-info {
          color: rgba(248, 250, 252, 0.7);
          font-size: 13px;
          line-height: 1.5;
          margin: 0 0 14px 0;
        }
        .city-phone {
          color: #f59e0b;
          font-size: 12.5px;
          font-weight: 600;
          text-decoration: none;
          display: inline-block;
        }
        .city-phone:hover {
          text-decoration: underline;
        }

        /* Section 2: Department Contacts */
        .depts-section {
          background-color: #0f172a;
          padding: 80px 8%;
          text-align: center;
          border-bottom: 1.5px solid rgba(245, 158, 11, 0.15);
        }
        .depts-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          max-width: 1200px;
          margin: 40px auto 0 auto;
        }
        .dept-card {
          background-color: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 10px;
          padding: 24px;
          text-align: center;
          transition: all 0.3s ease;
        }
        .dept-card:hover {
          border-color: #f59e0b;
          transform: translateY(-4px);
        }
        .dept-icon {
          font-size: 1.8rem;
          margin-bottom: 12px;
          display: block;
        }
        .dept-title {
          color: #f8fafc;
          font-size: 14.5px;
          font-weight: 700;
          margin: 0 0 8px 0;
        }
        .dept-desc {
          color: rgba(248, 250, 252, 0.6);
          font-size: 12px;
          line-height: 1.4;
          margin: 0 0 16px 0;
          height: 36px;
        }
        .dept-email {
          color: #f59e0b;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          word-break: break-all;
        }
        .dept-email:hover {
          text-decoration: underline;
        }

        /* Section 3: Live Support Panel */
        .live-status-section {
          background-color: #1e293b;
          padding: 80px 8%;
          text-align: center;
          border-bottom: 1.5px solid rgba(245, 158, 11, 0.15);
        }
        .live-status-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          max-width: 1200px;
          margin: 40px auto 0 auto;
        }
        .status-metric-card {
          background-color: #0f172a;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 10px;
          padding: 24px;
          position: relative;
        }
        .status-indicator {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: #f59e0b;
          box-shadow: 0 0 8px #f59e0b;
          animation: statusPulse 1.8s infinite ease-in-out;
        }
        @keyframes statusPulse {
          0% { opacity: 0.3; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.2); }
          100% { opacity: 0.3; transform: scale(0.9); }
        }
        .status-val {
          color: #f8fafc;
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 6px;
        }
        .status-lbl {
          color: rgba(248, 250, 252, 0.6);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* Section 4: Callback Scheduler */
        .callback-section {
          background-color: #0f172a;
          padding: 80px 8%;
          text-align: center;
          border-bottom: 1.5px solid rgba(245, 158, 11, 0.15);
        }
        .callback-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          max-width: 1100px;
          margin: 40px auto 0 auto;
          text-align: left;
          align-items: center;
        }
        .callback-info h3 {
          color: #f8fafc;
          font-size: 1.8rem;
          font-weight: 800;
          margin: 0 0 16px 0;
        }
        .callback-info h3 span {
          color: #f59e0b;
        }
        .callback-info p {
          color: rgba(248, 250, 252, 0.7);
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 24px;
        }
        .callback-form {
          background-color: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 30px;
        }
        .callback-input-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
          margin-bottom: 20px;
        }

        /* Section 5: Suggestion Feedback Box */
        .feedback-suggest-section {
          background-color: #1e293b;
          padding: 80px 8%;
          text-align: center;
        }
        .feedback-box-container {
          max-width: 700px;
          margin: 40px auto 0 auto;
          background-color: #0f172a;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 40px;
          text-align: left;
        }
        .emoji-ratings-container {
          display: flex;
          justify-content: space-between;
          margin: 24px 0 30px 0;
          gap: 15px;
        }
        .emoji-btn {
          background: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 50%;
          width: 54px;
          height: 54px;
          font-size: 1.6rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        .emoji-btn:hover {
          transform: scale(1.15);
          border-color: #f59e0b;
          box-shadow: 0 0 10px rgba(245, 158, 11, 0.25);
        }
        .emoji-btn.active {
          background-color: #f59e0b;
          border-color: #f59e0b;
          transform: scale(1.2);
          box-shadow: 0 0 15px #f59e0b;
        }

        /* Media queries for 5 sections */
        @media (max-width: 1024px) {
          .cities-grid, .depts-grid, .live-status-grid {
            grid-template-columns: 1fr 1fr;
            gap: 20px;
          }
          .callback-container {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
        @media (max-width: 600px) {
          .cities-grid, .depts-grid, .live-status-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .emoji-ratings-container {
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      `}</style>

      {/* Hero Banner Section */}
      <div className="contact-hero-container">
        {/* Left: Headline & Description */}
        <div className="contact-hero-content">
          <div className="contact-badge">Support 24/7</div>
          <h1 className="contact-title">
            Connect With <span>MeloCab</span>
          </h1>
          <p className="contact-description">
            Have questions about dynamic surge pricing policies, driver training audits, or B2B business profiles? 
            Our dedicated hospitality and tech support departments are standing by to assist you at any time.
          </p>

          <div className="contact-stats-grid">
            <div className="contact-stat-item">
              <span className="contact-stat-num">&lt; 5 mins</span>
              <span className="contact-stat-lbl">Response Time</span>
            </div>
            <div className="contact-stat-item">
              <span className="contact-stat-num">99.4%</span>
              <span className="contact-stat-lbl">Satisfaction Rate</span>
            </div>
            <div className="contact-stat-item">
              <span className="contact-stat-num">100%</span>
              <span className="contact-stat-lbl">Transparent Help</span>
            </div>
          </div>
        </div>

        {/* Right: Quick Connect Mini Cards */}
        <div className="contact-hero-cards">
          {/* Card 1: Call Support */}
          <div className="contact-mini-card">
            <div className="contact-mini-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div className="contact-mini-info">
              <h4>Call Customer Support</h4>
              <p>Speak to our dispatch desk: <a href="tel:+18005550199">+1 (800) 555-0199</a></p>
            </div>
          </div>

          {/* Card 2: Email support */}
          <div className="contact-mini-card">
            <div className="contact-mini-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div className="contact-mini-info">
              <h4>Write To Us</h4>
              <p>Email for standard inquiries: <a href="mailto:support@melocab.com">support@melocab.com</a></p>
            </div>
          </div>

          {/* Card 3: Live chat */}
          <div className="contact-mini-card">
            <div className="contact-mini-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <div className="contact-mini-info">
              <h4>24/7 Dispatch Control</h4>
              <p>Initiate quick live chat inside the active booking window.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="contact-main-section">
        <div className="contact-grid">
          {/* Left Column: Form */}
          <div className="contact-form-container">
            <h3 className="contact-form-title">Send a Message</h3>
            <p className="contact-form-subtitle">Fill in the fields below, and our automated queue router will dispatch this request to the right department.</p>
            
            {status.submitted && (
              <div className={`status-alert ${status.success ? 'success' : 'error'}`}>
                <span className={`status-icon ${status.success ? '' : 'error'}`}>
                  {status.success ? '✓' : '⚠'}
                </span>
                <span>{status.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Full Name <span>*</span></label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address <span>*</span></label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-input"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Optional (+1 234...)"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="form-input"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Subject of message"
                  />
                </div>
              </div>

              <div className="form-group full-width">
                <label className="form-label" htmlFor="message">Your Message <span>*</span></label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you need help with..."
                  required
                />
              </div>

              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>

          {/* Right Column: Office Map Card & Quick FAQ */}
          <div className="contact-info-panel">
            <div>
              <h3 className="info-header">Corporate <span>Headquarters</span></h3>
              <p className="info-text">Drop by our main administrative hub or mail official corporate documents here.</p>
            </div>

            {/* Stylized Interactive Map Card */}
            <div className="office-map-card">
              <div className="map-grid-overlay"></div>
              <div className="map-route-line"></div>
              <div className="map-pin">
                <div className="map-pin-pulse-bg"></div>
                <div className="map-pin-circle">
                  <span style={{ fontSize: '14px' }}>🚕</span>
                </div>
              </div>
              
              <div className="map-location-box">
                <div className="map-location-title">MeloCab Corporate Hub</div>
                <div className="map-location-address">
                  Connaught Place, Radial Road 3,<br />
                  Block E, New Delhi, 110001, India
                </div>
                <div className="map-coordinate">LAT: 28.6304° N | LNG: 77.2177° E</div>
              </div>
            </div>

            {/* Quick Support FAQ snippet */}
            <div className="contact-quick-faq">
              <h4 className="faq-snippet-title">Quick Help FAQ</h4>
              
              <div className="faq-snippet-item">
                <div className="faq-snippet-q">How quickly will I receive support response?</div>
                <p className="faq-snippet-a">Standard emails are replied to within 2 hours. Urgent in-ride queries submitted through chat receive instant callbacks.</p>
              </div>

              <div className="faq-snippet-item">
                <div className="faq-snippet-q">Where do I send lost-and-found queries?</div>
                <p className="faq-snippet-a">If you forgot an item in a cab, please use standard in-app support or immediately call us to hold the driver partner.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 1: City Offices Grid */}
      <div className="cities-section">
        <h2 className="info-header" style={{ textAlign: 'center', fontSize: '1.8rem', marginTop: '0' }}>
          Our Regional <span>Hubs</span>
        </h2>
        <p style={{ color: 'rgba(248, 250, 252, 0.7)', fontSize: '14px', maxWidth: '600px', margin: '10px auto 0 auto' }}>
          MeloCab operates across major metropolitan areas. Walk into any of our local partner centers for offline assistance.
        </p>
        <div className="cities-grid">
          {/* Office 1 */}
          <div className="city-card">
            <h4 className="city-name"><span>📍</span> New Delhi (HQ)</h4>
            <p className="city-info">Radial Road 3, Connaught Place, New Delhi, 110001</p>
            <p className="city-info" style={{ fontSize: '11px', color: 'rgba(248, 250, 252, 0.5)' }}>Hours: 09:00 AM - 08:00 PM</p>
            <a href="tel:+911145550101" className="city-phone">+91 (11) 4555-0101</a>
          </div>

          {/* Office 2 */}
          <div className="city-card">
            <h4 className="city-name"><span>📍</span> Mumbai</h4>
            <p className="city-info">Bandrapoint Plaza, Link Road, Bandra West, Mumbai, 400050</p>
            <p className="city-info" style={{ fontSize: '11px', color: 'rgba(248, 250, 252, 0.5)' }}>Hours: 10:00 AM - 07:00 PM</p>
            <a href="tel:+912245550202" className="city-phone">+91 (22) 4555-0202</a>
          </div>

          {/* Office 3 */}
          <div className="city-card">
            <h4 className="city-name"><span>📍</span> Bengaluru</h4>
            <p className="city-info">TechPark Boulevard, Phase 2, Whitefield, Bengaluru, 560066</p>
            <p className="city-info" style={{ fontSize: '11px', color: 'rgba(248, 250, 252, 0.5)' }}>Hours: 09:00 AM - 06:00 PM</p>
            <a href="tel:+918045550303" className="city-phone">+91 (80) 4555-0303</a>
          </div>

          {/* Office 4 */}
          <div className="city-card">
            <h4 className="city-name"><span>📍</span> Hyderabad</h4>
            <p className="city-info">Hitech Wave Arcade, Gachibowli, Hyderabad, 500032</p>
            <p className="city-info" style={{ fontSize: '11px', color: 'rgba(248, 250, 252, 0.5)' }}>Hours: 10:00 AM - 06:00 PM</p>
            <a href="tel:+914045550404" className="city-phone">+91 (40) 4555-0404</a>
          </div>
        </div>
      </div>

      {/* SECTION 2: Department Contacts / Directory */}
      <div className="depts-section">
        <h2 className="info-header" style={{ textAlign: 'center', fontSize: '1.8rem', marginTop: '0' }}>
          Departmental <span>Directory</span>
        </h2>
        <p style={{ color: 'rgba(248, 250, 252, 0.7)', fontSize: '14px', maxWidth: '600px', margin: '10px auto 0 auto' }}>
          Route your queries directly to the responsible team for the fastest possible response.
        </p>
        <div className="depts-grid">
          {/* Team 1 */}
          <div className="dept-card">
            <span className="dept-icon">💼</span>
            <h4 className="dept-title">Corporate Accounts</h4>
            <p className="dept-desc">Enterprise integrations, B2B profiles, and corporate booking packages.</p>
            <a href="mailto:corporate@melocab.com" className="dept-email">corporate@melocab.com</a>
          </div>

          {/* Team 2 */}
          <div className="dept-card">
            <span className="dept-icon">🤝</span>
            <h4 className="dept-title">Driver Partnerships</h4>
            <p className="dept-desc">Become a driver partner, submit documents, or ask about payouts.</p>
            <a href="mailto:partners@melocab.com" className="dept-email">partners@melocab.com</a>
          </div>

          {/* Team 3 */}
          <div className="dept-card">
            <span className="dept-icon">📣</span>
            <h4 className="dept-title">Media & PR</h4>
            <p className="dept-desc">Press releases, brand sponsorships, and marketing collaborations.</p>
            <a href="mailto:press@melocab.com" className="dept-email">press@melocab.com</a>
          </div>

          {/* Team 4 */}
          <div className="dept-card">
            <span className="dept-icon">⚖️</span>
            <h4 className="dept-title">Legal & Security</h4>
            <p className="dept-desc">Lost & found disputes, driver screening, and safety compliance audits.</p>
            <a href="mailto:security@melocab.com" className="dept-email">security@melocab.com</a>
          </div>
        </div>
      </div>

      {/* SECTION 3: Live Support Panel */}
      <div className="live-status-section">
        <h2 className="info-header" style={{ textAlign: 'center', fontSize: '1.8rem', marginTop: '0' }}>
          Live Support <span>Pulse</span>
        </h2>
        <p style={{ color: 'rgba(248, 250, 252, 0.7)', fontSize: '14px', maxWidth: '600px', margin: '10px auto 0 auto' }}>
          Real-time diagnostics of our support queues and system operational status.
        </p>
        <div className="live-status-grid">
          {/* Status 1 */}
          <div className="status-metric-card">
            <div className="status-indicator" style={{ backgroundColor: '#22c55e', boxShadow: '0 0 10px #22c55e' }}></div>
            <div className="status-val">34s</div>
            <div className="status-lbl">Avg Chat Wait Time</div>
          </div>

          {/* Status 2 */}
          <div className="status-metric-card">
            <div className="status-indicator" style={{ backgroundColor: '#22c55e', boxShadow: '0 0 10px #22c55e' }}></div>
            <div className="status-val">152</div>
            <div className="status-lbl">Agents Online Now</div>
          </div>

          {/* Status 3 */}
          <div className="status-metric-card">
            <div className="status-indicator" style={{ backgroundColor: '#22c55e', boxShadow: '0 0 10px #22c55e' }}></div>
            <div className="status-val">0</div>
            <div className="status-lbl">Calls in Queue</div>
          </div>

          {/* Status 4 */}
          <div className="status-metric-card">
            <div className="status-indicator" style={{ backgroundColor: '#22c55e', boxShadow: '0 0 10px #22c55e' }}></div>
            <div className="status-val">99.99%</div>
            <div className="status-lbl">System Dispatch Uptime</div>
          </div>
        </div>
      </div>

      {/* SECTION 4: Callback Scheduler */}
      <div className="callback-section">
        <div className="callback-container">
          {/* Info */}
          <div className="callback-info">
            <h3>Request an <span>Instant Callback</span></h3>
            <p>
              Don't want to wait on hold? Enter your phone number and choose the department you wish to speak to. 
              Our automated outbound dialer will connect an available agent and call you back in minutes.
            </p>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#f59e0b', fontSize: '18px' }}>✔</span>
                <span style={{ fontSize: '13px', color: '#f8fafc' }}>No call hold times</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#f59e0b', fontSize: '18px' }}>✔</span>
                <span style={{ fontSize: '13px', color: '#f8fafc' }}>Direct technical agents</span>
              </div>
            </div>
          </div>

          {/* Callback Form */}
          <div className="callback-form">
            {callbackStatus.submitted && (
              <div className="status-alert success" style={{ marginBottom: '16px' }}>
                <span className="status-icon">✓</span>
                <span>{callbackStatus.message}</span>
              </div>
            )}
            <form onSubmit={handleCallbackSubmit}>
              <div className="callback-input-row">
                <div className="form-group" style={{ marginBottom: '0' }}>
                  <label className="form-label" htmlFor="callback-phone">Phone Number <span>*</span></label>
                  <input
                    type="tel"
                    id="callback-phone"
                    name="phone"
                    value={callbackData.phone}
                    onChange={handleCallbackChange}
                    className="form-input"
                    placeholder="Enter phone with country code"
                    required
                  />
                </div>
              </div>
              <div className="form-row" style={{ marginBottom: '16px' }}>
                <div className="form-group" style={{ marginBottom: '0' }}>
                  <label className="form-label" htmlFor="callback-dept">Department</label>
                  <select
                    id="callback-dept"
                    name="dept"
                    value={callbackData.dept}
                    onChange={handleCallbackChange}
                    className="form-input"
                    style={{ backgroundColor: '#0f172a' }}
                  >
                    <option value="Customer Support">Customer Support</option>
                    <option value="Driver Recruitment">Driver Recruitment</option>
                    <option value="Corporate Sales">Corporate Sales</option>
                    <option value="Billing & Fares">Billing & Fares</option>
                  </select>
                </div>
                <div className="form-group" style={{ marginBottom: '0' }}>
                  <label className="form-label" htmlFor="callback-time">Call Time</label>
                  <select
                    id="callback-time"
                    name="time"
                    value={callbackData.time}
                    onChange={handleCallbackChange}
                    className="form-input"
                    style={{ backgroundColor: '#0f172a' }}
                  >
                    <option value="ASAP">ASAP (Within 5 mins)</option>
                    <option value="In 30 Minutes">In 30 Minutes</option>
                    <option value="In 1 Hour">In 1 Hour</option>
                    <option value="Tomorrow Morning">Tomorrow Morning</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="submit-btn">Schedule Callback</button>
            </form>
          </div>
        </div>
      </div>

      {/* SECTION 5: Customer Feedback Suggestion Box */}
      <div className="feedback-suggest-section">
        <h2 className="info-header" style={{ textAlign: 'center', fontSize: '1.8rem', marginTop: '0' }}>
          Passenger <span>Feedback Box</span>
        </h2>
        <p style={{ color: 'rgba(248, 250, 252, 0.7)', fontSize: '14px', maxWidth: '600px', margin: '10px auto 0 auto' }}>
          Your feedback goes directly to our operations directors. Select an emoji representing your recent ride experience and share your thoughts.
        </p>

        <div className="feedback-box-container">
          {feedbackStatus.submitted && (
            <div className={`status-alert ${feedbackStatus.success ? 'success' : 'error'}`} style={{ marginBottom: '20px' }}>
              <span className={`status-icon ${feedbackStatus.success ? '' : 'error'}`}>
                {feedbackStatus.success ? '✓' : '⚠'}
              </span>
              <span>{feedbackStatus.message}</span>
            </div>
          )}

          <form onSubmit={handleFeedbackSubmit}>
            <label className="form-label">How would you rate your recent experience? <span>*</span></label>
            <div className="emoji-ratings-container">
              <button
                type="button"
                className={`emoji-btn ${feedback.emoji === 'angry' ? 'active' : ''}`}
                onClick={() => handleFeedbackEmoji('angry')}
                title="Poor"
              >
                😠
              </button>
              <button
                type="button"
                className={`emoji-btn ${feedback.emoji === 'neutral' ? 'active' : ''}`}
                onClick={() => handleFeedbackEmoji('neutral')}
                title="Fair"
              >
                😐
              </button>
              <button
                type="button"
                className={`emoji-btn ${feedback.emoji === 'good' ? 'active' : ''}`}
                onClick={() => handleFeedbackEmoji('good')}
                title="Good"
              >
                🙂
              </button>
              <button
                type="button"
                className={`emoji-btn ${feedback.emoji === 'excellent' ? 'active' : ''}`}
                onClick={() => handleFeedbackEmoji('excellent')}
                title="Excellent"
              >
                🤩
              </button>
            </div>

            <div className="form-group" style={{ marginBottom: '24px' }}>
              <label className="form-label" htmlFor="feedback-comment">Suggestions or Comments (Anonymous)</label>
              <textarea
                id="feedback-comment"
                value={feedback.comment}
                onChange={(e) => setFeedback(prev => ({ ...prev, comment: e.target.value }))}
                className="form-textarea"
                placeholder="Share any advice, driver compliments, or app suggestions with our executive team..."
              />
            </div>

            <button type="submit" className="submit-btn">Submit Anonymous Feedback</button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Contact;
