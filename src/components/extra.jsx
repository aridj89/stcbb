import React, { useState } from 'react';
import { Code, Zap, Wrench, Palette, Camera, Heart, Award, Globe, ChevronLeft, Sparkles, Check } from 'lucide-react';
import styles from './extra.module.css';

export default function ExtraPage({ userName }) {
  const [selectedTeams, setSelectedTeams] = useState([]);
  const [showQuestions, setShowQuestions] = useState(false);
  const [answers, setAnswers] = useState({});
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  // Questions générales
  const generalQuestions = [
    {
      id: 'exp_clubs',
      type: 'radio',
      question: 'Do you have previous experience in clubs or organizations?',
      options: ['Yes', 'No']
    },
    {
      id: 'exp_details',
      type: 'text',
      question: 'If yes, please specify:',
      conditional: 'exp_clubs',
      conditionalValue: 'Yes'
    },
    {
      id: 'skills',
      type: 'checkbox',
      question: 'What are your strongest skills? (You can choose more than one)',
      options: [
        'Programming / Tech',
        'Electronics',
        'Mechanics',
        'Design / Video Editing',
        'Communication / Languages',
        'Management / Organization',
        'Artistic creation',
        'Volunteering / Social work'
      ]
    },
    {
      id: 'skills_other',
      type: 'text',
      question: 'Other skills:',
      placeholder: 'Specify other skills...'
    }
  ];

  // Questions conditionnelles pour Communication / Languages
  const languageQuestions = [
    {
      id: 'languages',
      type: 'checkbox',
      question: 'Languages spoken:',
      options: ['English', 'French', 'Arabic', 'Spanish', 'German']
    },
    {
      id: 'languages_other',
      type: 'text',
      question: 'Other languages:',
      placeholder: 'Specify other languages...'
    },
    {
      id: 'comm_focus',
      type: 'checkbox',
      question: 'Communication focus:',
      options: [
        'Writing / Content creation',
        'Translation',
        'Public speaking',
        'Social media management'
      ]
    }
  ];

  // Questions conditionnelles pour Design / Video Editing
  const designQuestions = [
    {
      id: 'design_software',
      type: 'checkbox',
      question: 'Software:',
      options: [
        'Adobe Photoshop',
        'Adobe Illustrator',
        'Adobe Premiere Pro',
        'After Effects',
        'Canva',
        'CapCut',
        'Figma',
        'DaVinci Resolve'
      ]
    },
    {
      id: 'design_software_other',
      type: 'text',
      question: 'Other software:',
      placeholder: 'Specify other software...'
    }
  ];

  // Questions conditionnelles pour Mechanics
  const mechanicsQuestions = [
    {
      id: 'mech_specialties',
      type: 'checkbox',
      question: 'Specialties:',
      options: [
        'SolidWorks',
        'Fusion 360',
        'AutoCAD',
        '3D printing',
        'Mechanical assembly',
        'CNC / Manufacturing'
      ]
    },
    {
      id: 'mech_specialties_other',
      type: 'text',
      question: 'Other specialties:',
      placeholder: 'Specify other specialties...'
    }
  ];

  // Questions conditionnelles pour Programming / Tech
  const programmingQuestions = [
    {
      id: 'prog_languages',
      type: 'checkbox',
      question: 'Languages & Tools:',
      options: [
        'Python',
        'C / C++',
        'Java',
        'JavaScript',
        'HTML / CSS',
        'PHP',
        'SQL / Database',
        'MATLAB',
        'Arduino / ESP'
      ]
    },
    {
      id: 'prog_languages_other',
      type: 'text',
      question: 'Other languages/tools:',
      placeholder: 'Specify other languages or tools...'
    }
  ];

  const teams = [
    { 
      id: 'code', 
      name: 'Code Unit', 
      icon: Code,
      logo: '/logos/code-logo.png',
      desc: 'Web & Mobile Development'
    },
    { 
      id: 'electro', 
      name: 'Electro Unit', 
      icon: Zap,
      logo: '/logos/electro-logo.png',
      desc: 'Electronics & Circuits'
    },
    { 
      id: 'mecha', 
      name: 'Mecha Unit', 
      icon: Wrench,
      logo: '/logos/mecha-logo.png',
      desc: 'Mechanical Engineering'
    },
    { 
      id: 'art', 
      name: 'Art Unit', 
      icon: Palette,
      logo: '/logos/art-logo.png',
      desc: 'Design & Graphics'
    },
    { 
      id: 'media', 
      name: 'Media Unit', 
      icon: Camera,
      logo: '/logos/media-logo.png',
      desc: 'Photography & Video'
    },
    { 
      id: 'care', 
      name: 'Care Unit', 
      icon: Heart,
      logo: '/logos/care-logo.png',
      desc: 'Community & Support'
    },
    { 
      id: 'skills', 
      name: 'Skills Unit', 
      icon: Award,
      logo: '/logos/skills-logo.png',
      desc: 'Training & Workshops'
    },
    { 
      id: 'lingua', 
      name: 'Lingua Unit', 
      icon: Globe,
      logo: '/logos/lingua-logo.png',
      desc: 'Languages & Communication'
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

  const handleAnswerChange = (questionId, value, isCheckbox = false) => {
    if (isCheckbox) {
      const currentValues = answers[questionId] || [];
      if (currentValues.includes(value)) {
        setAnswers({ ...answers, [questionId]: currentValues.filter(v => v !== value) });
      } else {
        setAnswers({ ...answers, [questionId]: [...currentValues, value] });
      }
    } else {
      setAnswers({ ...answers, [questionId]: value });
    }
  };

  const handleSubmitAnswers = () => {
    const requiredFields = ['exp_clubs', 'skills'];
    const allFilled = requiredFields.every(field => {
      const answer = answers[field];
      return answer && (Array.isArray(answer) ? answer.length > 0 : answer.trim() !== '');
    });
    
    if (allFilled) {
      setShowSuccessPopup(true);
    } else {
      alert('⚠️ Please answer all required questions!');
    }
  };

  const renderQuestion = (q, index) => {
    // Check conditional display
    if (q.conditional) {
      const condAnswer = answers[q.conditional];
      if (condAnswer !== q.conditionalValue) {
        return null;
      }
    }

    return (
      <div key={q.id} className={styles.questionCard} style={{animationDelay: `${index * 0.1}s`}}>
        <p className={styles.questionText}>{q.question}</p>
        
        {q.type === 'text' && (
          <input
            type="text"
            value={answers[q.id] || ''}
            onChange={(e) => handleAnswerChange(q.id, e.target.value)}
            className={styles.input}
            placeholder={q.placeholder || 'Type your answer here...'}
          />
        )}

        {q.type === 'radio' && (
          <div className={styles.radioGroup}>
            {q.options.map(option => (
              <label key={option} className={styles.radioLabel}>
                <input
                  type="radio"
                  name={q.id}
                  value={option}
                  checked={answers[q.id] === option}
                  onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                />
                {option}
              </label>
            ))}
          </div>
        )}

        {q.type === 'checkbox' && (
          <div className={styles.checkboxGroup}>
            {q.options.map(option => (
              <label key={option} className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={(answers[q.id] || []).includes(option)}
                  onChange={() => handleAnswerChange(q.id, option, true)}
                />
                {option}
              </label>
            ))}
          </div>
        )}
      </div>
    );
  };

  const shouldShowLanguageQuestions = () => {
    return (answers['skills'] || []).includes('Communication / Languages');
  };

  const shouldShowDesignQuestions = () => {
    return (answers['skills'] || []).includes('Design / Video Editing');
  };

  const shouldShowMechanicsQuestions = () => {
    return (answers['skills'] || []).includes('Mechanics');
  };

  const shouldShowProgrammingQuestions = () => {
    return (answers['skills'] || []).includes('Programming / Tech');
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
          backgroundColor: 'rgba(0, 0, 0, 0.8)'
        }}>
          <div style={{
            textAlign: 'center',
            padding: '4rem',
            backgroundColor: 'rgba(20, 0, 0, 0.95)',
            borderRadius: '2rem',
            border: '3px solid #ff0000',
            boxShadow: '0 0 60px rgba(255, 0, 0, 0.8)',
            maxWidth: '600px'
          }}>
            <div style={{marginBottom: '2rem'}}>
              <Sparkles size={80} color="#ff0000" style={{
                filter: 'drop-shadow(0 0 30px rgba(255, 0, 0, 0.8))'
              }} />
            </div>
            
            <h2 style={{
              fontSize: '3.5rem',
              fontWeight: 900,
              color: '#ff0000',
              marginBottom: '2rem',
              textShadow: '0 0 40px rgba(255, 0, 0, 0.6)'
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
            <p className={styles.subtitle}>Complete your <span className={styles.teamName}>application</span></p>
          </div>

          {/* Section 1: General Questions */}
          <div style={{marginBottom: '3rem'}}>
            <div style={{
              textAlign: 'center',
              marginBottom: '2rem',
              padding: '1.5rem',
              backgroundColor: 'rgba(255, 0, 0, 0.1)',
              borderRadius: '1rem',
              border: '2px solid rgba(255, 0, 0, 0.3)'
            }}>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: 900,
                color: '#ff0000',
                textShadow: '0 0 20px rgba(255, 0, 0, 0.5)'
              }}>
                Section 1 — General Experience
              </h2>
            </div>
            {generalQuestions.map((q, i) => renderQuestion(q, i))}
          </div>

          {/* Section 2: Skills */}
          <div style={{marginBottom: '3rem'}}>
            <div style={{
              textAlign: 'center',
              marginBottom: '2rem',
              padding: '1.5rem',
              backgroundColor: 'rgba(255, 0, 0, 0.1)',
              borderRadius: '1rem',
              border: '2px solid rgba(255, 0, 0, 0.3)'
            }}>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: 900,
                color: '#ff0000',
                textShadow: '0 0 20px rgba(255, 0, 0, 0.5)'
              }}>
                Section 2 — Skills & Abilities
              </h2>
            </div>
          </div>

          {/* Conditional: Communication / Languages */}
          {shouldShowLanguageQuestions() && (
            <div style={{marginBottom: '3rem'}}>
              <div style={{
                textAlign: 'center',
                marginBottom: '2rem',
                padding: '1.5rem',
                backgroundColor: 'rgba(255, 0, 0, 0.15)',
                borderRadius: '1rem',
                border: '2px solid rgba(255, 0, 0, 0.4)'
              }}>
                <Globe size={40} color="#ff0000" style={{marginBottom: '0.5rem'}} />
                <h3 style={{
                  fontSize: '2rem',
                  fontWeight: 900,
                  color: '#ff0000',
                  textShadow: '0 0 15px rgba(255, 0, 0, 0.4)'
                }}>
                  Communication / Languages Details
                </h3>
              </div>
              {languageQuestions.map((q, i) => renderQuestion(q, i))}
            </div>
          )}

          {/* Conditional: Design / Video Editing */}
          {shouldShowDesignQuestions() && (
            <div style={{marginBottom: '3rem'}}>
              <div style={{
                textAlign: 'center',
                marginBottom: '2rem',
                padding: '1.5rem',
                backgroundColor: 'rgba(255, 0, 0, 0.15)',
                borderRadius: '1rem',
                border: '2px solid rgba(255, 0, 0, 0.4)'
              }}>
                <Palette size={40} color="#ff0000" style={{marginBottom: '0.5rem'}} />
                <h3 style={{
                  fontSize: '2rem',
                  fontWeight: 900,
                  color: '#ff0000',
                  textShadow: '0 0 15px rgba(255, 0, 0, 0.4)'
                }}>
                  Design / Video Editing Details
                </h3>
              </div>
              {designQuestions.map((q, i) => renderQuestion(q, i))}
            </div>
          )}

          {/* Conditional: Mechanics */}
          {shouldShowMechanicsQuestions() && (
            <div style={{marginBottom: '3rem'}}>
              <div style={{
                textAlign: 'center',
                marginBottom: '2rem',
                padding: '1.5rem',
                backgroundColor: 'rgba(255, 0, 0, 0.15)',
                borderRadius: '1rem',
                border: '2px solid rgba(255, 0, 0, 0.4)'
              }}>
                <Wrench size={40} color="#ff0000" style={{marginBottom: '0.5rem'}} />
                <h3 style={{
                  fontSize: '2rem',
                  fontWeight: 900,
                  color: '#ff0000',
                  textShadow: '0 0 15px rgba(255, 0, 0, 0.4)'
                }}>
                  Mechanics Details
                </h3>
              </div>
              {mechanicsQuestions.map((q, i) => renderQuestion(q, i))}
            </div>
          )}

          {/* Conditional: Programming / Tech */}
          {shouldShowProgrammingQuestions() && (
            <div style={{marginBottom: '3rem'}}>
              <div style={{
                textAlign: 'center',
                marginBottom: '2rem',
                padding: '1.5rem',
                backgroundColor: 'rgba(255, 0, 0, 0.15)',
                borderRadius: '1rem',
                border: '2px solid rgba(255, 0, 0, 0.4)'
              }}>
                <Code size={40} color="#ff0000" style={{marginBottom: '0.5rem'}} />
                <h3 style={{
                  fontSize: '2rem',
                  fontWeight: 900,
                  color: '#ff0000',
                  textShadow: '0 0 15px rgba(255, 0, 0, 0.4)'
                }}>
                  Programming / Tech Details
                </h3>
              </div>
              {programmingQuestions.map((q, i) => renderQuestion(q, i))}
            </div>
          )}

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