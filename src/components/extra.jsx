import React, { useState } from 'react';
import { Code, Zap, Wrench, Palette, Camera, Heart, Award, Globe, ChevronLeft, Sparkles, Check } from 'lucide-react';
import styles from './extra.module.css';

export default function ExtraPage({ userName }) {
  const [selectedTeams, setSelectedTeams] = useState([]);
  const [showQuestions, setShowQuestions] = useState(false);
  const [answers, setAnswers] = useState({});
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const teams = [
    { 
      id: 'code', 
      name: 'Code Unit', 
      icon: Code,
      logo: '/logos/code-logo.png',
      desc: 'Web & Mobile Development',
      questions: [
        { id: 'code1', q: 'What programming languages do you know?' },
        { id: 'code2', q: 'Have you built any projects before? Describe them.' },
        { id: 'code3', q: 'Why do you want to join the Code Unit?' }
      ]
    },
    { 
      id: 'electro', 
      name: 'Electro Unit', 
      icon: Zap,
      logo: '/logos/electro-logo.png',
      desc: 'Electronics & Circuits',
      questions: [
        { id: 'electro1', q: 'What electronics projects have you worked on?' },
        { id: 'electro2', q: 'What tools and components are you familiar with?' },
        { id: 'electro3', q: 'Why are you interested in the Electro Unit?' }
      ]
    },
    { 
      id: 'mecha', 
      name: 'Mecha Unit', 
      icon: Wrench,
      logo: '/logos/mecha-logo.png',
      desc: 'Mechanical Engineering',
      questions: [
        { id: 'mecha1', q: 'Describe your mechanical engineering experience' },
        { id: 'mecha2', q: 'What CAD software or tools do you use?' },
        { id: 'mecha3', q: 'Why do you want to join the Mecha Unit?' }
      ]
    },
    { 
      id: 'art', 
      name: 'Art Unit', 
      icon: Palette,
      logo: '/logos/art-logo.png',
      desc: 'Design & Graphics',
      questions: [
        { id: 'art1', q: 'What design tools do you use? (Figma, Photoshop, etc.)' },
        { id: 'art2', q: 'Share examples of your work or your design style' },
        { id: 'art3', q: 'Why are you passionate about design?' }
      ]
    },
    { 
      id: 'media', 
      name: 'Media Unit', 
      icon: Camera,
      logo: '/logos/media-logo.png',
      desc: 'Photography & Video',
      questions: [
        { id: 'media1', q: 'What equipment and software do you use for media?' },
        { id: 'media2', q: 'Share examples of your photography or video work' },
        { id: 'media3', q: 'Why do you want to join the Media Unit?' }
      ]
    },
    { 
      id: 'care', 
      name: 'Care Unit', 
      icon: Heart,
      logo: '/logos/care-logo.png',
      desc: 'Community & Support',
      questions: [
        { id: 'care1', q: 'How do you support and help others in a team?' },
        { id: 'care2', q: 'Describe your people skills and empathy' },
        { id: 'care3', q: 'Why do you want to join the Care Unit?' }
      ]
    },
    { 
      id: 'skills', 
      name: 'Skills Unit', 
      icon: Award,
      logo: '/logos/skills-logo.png',
      desc: 'Training & Workshops',
      questions: [
        { id: 'skills1', q: 'What skills do you want to teach or share?' },
        { id: 'skills2', q: 'Have you organized or led workshops before?' },
        { id: 'skills3', q: 'Why are you interested in the Skills Unit?' }
      ]
    },
    { 
      id: 'lingua', 
      name: 'Lingua Unit', 
      icon: Globe,
      logo: '/logos/lingua-logo.png',
      desc: 'Languages & Communication',
      questions: [
        { id: 'lingua1', q: 'What languages do you speak fluently?' },
        { id: 'lingua2', q: 'How do you use language skills to connect people?' },
        { id: 'lingua3', q: 'Why do you want to join the Lingua Unit?' }
      ]
    }
  ];

  const handleTeamToggle = (teamId) => {
    if (selectedTeams.includes(teamId)) {
      setSelectedTeams(selectedTeams.filter(id => id !== teamId));
    } else if (selectedTeams.length < 3) {
      setSelectedTeams([...selectedTeams, teamId]);
    }
  };

  const handleContinueToQuestions = () => {
    if (selectedTeams.length === 3) {
      setShowQuestions(true);
    } else {
      alert('⚠️ Please select exactly 3 teams!');
    }
  };

  const handleBackToTeams = () => {
    setShowQuestions(false);
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const handleSubmitAnswers = () => {
    const allQuestions = selectedTeams.flatMap(teamId => {
      const team = teams.find(t => t.id === teamId);
      return team.questions;
    });
    
    const allAnswered = allQuestions.every(q => answers[q.id]?.trim());
    
    if (allAnswered) {
      setShowSuccessPopup(true);
    } else {
      alert('⚠️ Please answer all questions!');
    }
  };

  return (
    <div className={styles.container}>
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

      {showSuccessPopup && (
        <div style={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          pointerEvents: 'none'
        }}>
          <div style={{
            textAlign: 'center',
            padding: '4rem',
            backgroundColor: 'rgba(20, 0, 0, 0.95)',
            borderRadius: '2rem',
            border: '3px solid #ff0000',
            boxShadow: '0 0 60px rgba(255, 0, 0, 0.8)',
            maxWidth: '600px',
            pointerEvents: 'auto',
            animation: 'floatAndPulse 3s ease-in-out infinite'
          }}>
            <div style={{marginBottom: '2rem'}}>
              <Sparkles size={80} color="#ff0000" style={{
                animation: 'continuousSpin 2s linear infinite',
                filter: 'drop-shadow(0 0 30px rgba(255, 0, 0, 0.8))'
              }} />
            </div>
            
            <h2 style={{
              fontSize: '3.5rem',
              fontWeight: 900,
              color: '#ff0000',
              marginBottom: '2rem',
              textShadow: '0 0 40px rgba(255, 0, 0, 0.6)',
              animation: 'bounce 1s infinite'
            }}>
              {userName}
            </h2>
            
            <div style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '1.5rem',
              lineHeight: '1.6'
            }}>
              <p style={{marginBottom: '1rem'}}>
                Merci pour votre candidature ! 🎉
              </p>
              <p style={{color: '#ff6b6b', fontSize: '1.8rem'}}>
                STCB va vous contacter très bientôt
              </p>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '2rem',
              flexWrap: 'wrap'
            }}>
              {selectedTeams.map(teamId => {
                const team = teams.find(t => t.id === teamId);
                return (
                  <div key={teamId} style={{
                    padding: '0.8rem 1.5rem',
                    backgroundColor: 'rgba(255, 0, 0, 0.2)',
                    borderRadius: '1rem',
                    border: '2px solid #ff0000',
                    color: 'white',
                    fontSize: '1.1rem',
                    fontWeight: 'bold'
                  }}>
                    {team.name}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {!showQuestions && (
        <div className={styles.formWrapper} style={{maxWidth: '1200px'}}>
          <div className={styles.header}>
            <h1 className={styles.mainTitle}>Choose Your Units</h1>
            <p className={styles.subtitle}>Select exactly <span className={styles.teamName}>3 teams</span></p>
            <div className={styles.sparkleRow} style={{marginTop: '1rem'}}>
              <Sparkles className={styles.sparkle} size={24} />
              <span className={styles.instruction} style={{fontSize: '1.5rem', color: selectedTeams.length === 3 ? '#00ff00' : '#ff6b6b'}}>
                {selectedTeams.length}/3 selected
              </span>
              <Sparkles className={styles.sparkle} size={24} />
            </div>
          </div>

          <div className={styles.teamsGrid}>
            {teams.map((team, index) => {
              const Icon = team.icon;
              const isSelected = selectedTeams.includes(team.id);
              const isDisabled = !isSelected && selectedTeams.length >= 3;
              
              return (
                <div
                  key={team.id}
                  className={styles.teamCard}
                  onClick={() => !isDisabled && handleTeamToggle(team.id)}
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    opacity: isDisabled ? 0.4 : 1,
                    cursor: isDisabled ? 'not-allowed' : 'pointer',
                    border: isSelected ? '3px solid #ff0000' : '2px solid rgba(255, 0, 0, 0.3)',
                    transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                    position: 'relative'
                  }}
                >
                  {isSelected && (
                    <div style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      backgroundColor: '#ff0000',
                      borderRadius: '50%',
                      width: '40px',
                      height: '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 0 20px rgba(255, 0, 0, 0.8)'
                    }}>
                      <Check size={24} color="white" />
                    </div>
                  )}
                  <div className={styles.teamIcon}>
                    <img 
                      src={team.logo} 
                      alt={team.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '50%'
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;color:#ff0000;font-size:3rem;font-weight:bold;">${team.name.charAt(0)}</div>`;
                      }}
                    />
                  </div>
                  <h3 className={styles.teamTitle}>{team.name}</h3>
                  <p className={styles.teamDesc}>{team.desc}</p>
                </div>
              );
            })}
          </div>

          <button 
            onClick={handleContinueToQuestions} 
            className={styles.submitBtn}
            style={{
              marginTop: '3rem',
              opacity: selectedTeams.length === 3 ? 1 : 0.5,
              cursor: selectedTeams.length === 3 ? 'pointer' : 'not-allowed'
            }}
          >
            <span className={styles.btnContent}>
              Continue to Questions
              <Sparkles className={styles.btnIcon} size={28} />
            </span>
            <div className={styles.btnHoverEffect}></div>
          </button>
        </div>
      )}

      {showQuestions && (
        <div className={styles.questionsWrapper}>
          <button onClick={handleBackToTeams} className={styles.backBtn}>
            <ChevronLeft size={20} />
            Back to Units Selection
          </button>

          <div className={styles.header}>
            <h1 className={styles.mainTitle}>Answer Questions</h1>
            <p className={styles.subtitle}>For your <span className={styles.teamName}>3 selected teams</span></p>
          </div>

          {selectedTeams.map((teamId) => {
            const team = teams.find(t => t.id === teamId);
            const Icon = team.icon;
            
            return (
              <div key={teamId} style={{marginBottom: '3rem'}}>
                <div style={{
                  textAlign: 'center',
                  marginBottom: '2rem',
                  padding: '1.5rem',
                  backgroundColor: 'rgba(255, 0, 0, 0.1)',
                  borderRadius: '1rem',
                  border: '2px solid rgba(255, 0, 0, 0.3)'
                }}>
                  <Icon size={48} color="#ff0000" style={{marginBottom: '1rem'}} />
                  <h2 style={{
                    fontSize: '2.5rem',
                    fontWeight: 900,
                    color: '#ff0000',
                    textShadow: '0 0 20px rgba(255, 0, 0, 0.5)'
                  }}>
                    {team.name}
                  </h2>
                </div>

                {team.questions.map((question, index) => (
                  <div key={question.id} className={styles.questionCard} style={{animationDelay: `${index * 0.1}s`}}>
                    <div className={styles.questionHeader}>
                      <div className={styles.iconBox}>
                        <Icon size={28} color="#ff0000" />
                      </div>
                      <span className={styles.questionTeamName}>Question {index + 1}</span>
                    </div>
                    <p className={styles.questionText}>{question.q}</p>
                    <textarea
                      value={answers[question.id] || ''}
                      onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                      className={styles.textarea}
                      placeholder="Type your answer here..."
                    />
                  </div>
                ))}
              </div>
            );
          })}

          <button onClick={handleSubmitAnswers} className={styles.submitBtn}>
            <span className={styles.btnContent}>
              Submit Application
              <Sparkles className={styles.btnIcon} size={28} />
            </span>
            <div className={styles.btnHoverEffect}></div>
          </button>
        </div>
      )}
    </div>
  );
}