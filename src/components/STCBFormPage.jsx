import React, { useState, useEffect } from 'react';
import { Users, Mail, Phone, Sparkles, Star, GraduationCap, Calendar } from 'lucide-react';
import styles from './STCBFormPage.module.css';
import ExtraPage from './extra';

export default function STCBFormPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', age: '', major: '' });
  const [showWelcome, setShowWelcome] = useState(false);
  const [showExtraPage, setShowExtraPage] = useState(false);
  const [nameTyping, setNameTyping] = useState('');
  const [selectedTeam] = useState('STCB team');

  useEffect(() => {
    if (formData.name) {
      setNameTyping('');
      let i = 0;
      const interval = setInterval(() => {
        if (i <= formData.name.length) {
          setNameTyping(formData.name.slice(0, i));
          i++;
        } else {
          clearInterval(interval);
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, [formData.name]);

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.phone && formData.age && formData.major) {
      // Show welcome animation first
      setShowWelcome(true);
      // After 4 seconds, go to extra page
      setTimeout(() => {
        setShowWelcome(false);
        setShowExtraPage(true);
      }, 4000);
    } else {
      alert('⚠️ Please fill in all fields!');
    }
  };

  // If showExtraPage is true, show ExtraPage
  if (showExtraPage) {
    return <ExtraPage userName={formData.name} />;
  }

  return (
    <div className={styles.container}>
      {/* Animated background */}
      <div className={styles.background}>
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className={styles.floatingCircle}
            style={{
              width: Math.random() * 200 + 50 + 'px',
              height: Math.random() * 200 + 50 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animationDelay: Math.random() * 5 + 's',
              animationDuration: Math.random() * 10 + 5 + 's'
            }}
          />
        ))}
      </div>

      {/* Big Welcome Popup */}
      {showWelcome && (
        <div className={styles.welcomeOverlay}>
          <div className={styles.welcomeContent}>
            <div className={styles.welcomeIcon}>
              <Sparkles className={styles.sparkleIcon} size={80} />
            </div>
            <h2 className={styles.welcomeName}>{formData.name}</h2>
            <div className={styles.welcomeMessage}>
              <span className={styles.gradientText}>
                Welcome to STCB Club!
              </span>
            </div>
            <div className={styles.starsContainer}>
              <Star className={styles.star} size={40} style={{animationDelay: '0s'}} />
              <Star className={styles.star} size={40} style={{animationDelay: '0.1s'}} />
              <Star className={styles.star} size={40} style={{animationDelay: '0.2s'}} />
            </div>
          </div>
        </div>
      )}

      <div className={styles.formWrapper}>
        {/* Animated Header */}
        <div className={styles.header}>
          <div className={styles.slideDown}>
            <h1 className={styles.mainTitle}>
              {nameTyping && (
                <span className={styles.typingText}>
                  {nameTyping}<span className={styles.cursor}>|</span>
                </span>
              )}
              {!nameTyping && 'Inscription'}
            </h1>
          </div>
          <div className={styles.slideDown} style={{animationDelay: '0.2s'}}>
            <p className={styles.subtitle}>
              Join <span className={styles.teamName}>{selectedTeam}</span>
            </p>
          </div>
          <div className={styles.sparkleRow} style={{animationDelay: '0.4s'}}>
            <Sparkles className={styles.sparkle} size={24} />
            <span className={styles.instruction}>Fill in your information</span>
            <Sparkles className={styles.sparkle} size={24} />
          </div>
        </div>

        {/* Form */}
        <div className={styles.formCard}>
          {/* Name Field */}
          <div className={styles.fieldWrapper} style={{animationDelay: '0.6s'}}>
            <label className={styles.label}>
              <div className={styles.iconBox + ' ' + styles.blueIcon}>
                <Users size={28} />
              </div>
              Full Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={styles.input}
              placeholder="first and last name"
            />
          </div>

          {/* Email Field */}
          <div className={styles.fieldWrapper + ' ' + styles.slideLeft} style={{animationDelay: '0.8s'}}>
            <label className={styles.label}>
              <div className={styles.iconBox + ' ' + styles.purpleIcon}>
                <Mail size={28} />
              </div>
              Email <span className={styles.required}></span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={styles.input}
              placeholder="email@example.com"
            />
          </div>

          {/* Age Field */}
          <div className={styles.fieldWrapper} style={{animationDelay: '1s'}}>
            <label className={styles.label}>
              <div className={styles.iconBox + ' ' + styles.tealIcon}>
                <Calendar size={28} />
              </div>
              Age <span className={styles.required}></span>
            </label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              className={styles.input}
              placeholder="18"
              min="1"
              max="100"
            />
          </div>

          {/* Phone Field */}
          <div className={styles.fieldWrapper + ' ' + styles.slideLeft} style={{animationDelay: '1.2s'}}>
            <label className={styles.label}>
              <div className={styles.iconBox + ' ' + styles.greenIcon}>
                <Phone size={28} />
              </div>
              Phone Number
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={styles.input}
              placeholder="0555 -...-..."
            />
          </div>

          {/* Major Field */}
          <div className={styles.fieldWrapper} style={{animationDelay: '1.4s'}}>
            <label className={styles.label}>
              <div className={styles.iconBox + ' ' + styles.orangeIcon}>
                <GraduationCap size={28} />
              </div>
              Field of Study / Major
            </label>
            <input
              type="text"
              value={formData.major}
              onChange={(e) => setFormData({ ...formData, major: e.target.value })}
              className={styles.input}
              placeholder="Computer Science, Medicine, Engineering..."
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className={styles.submitBtn}
            style={{animationDelay: '1.6s'}}
          >
            <span className={styles.btnContent}>
              Continue to Unit Selection
              <Sparkles className={styles.btnIcon} size={28} />
            </span>
            <div className={styles.btnHoverEffect}></div>
          </button>
        </div>
      </div>
    </div>
  );
}