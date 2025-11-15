import React from 'react';
import { Code, Palette, Video, Users, Sparkles, ArrowRight } from 'lucide-react';
import styles from './WelcomePage.module.css';

export default function WelcomePage({ onNavigate }) {
  const [selectedTeam, setSelectedTeam] = React.useState(null);

  const teams = [
    { 
      name: 'Code Unit', 
      icon: Code, 
      color: '#3b82f6', 
      logo: 'code-logo.png',
      description: 'Join the world of software and innovation! Members create applications, websites, and digital solutions that support the club\'s events and competitions.',
      tools: 'Languages: Python, Java, C++, HTML/CSS, JavaScript.'
    },
    { 
      name: 'Electro Unit', 
      icon: Code, 
      color: '#a855f7', 
      logo: 'electro-logo.png',
      description: 'If circuits, microcontrollers, and LEDs excite you — this is your place! Members design, build, and repair electronic systems for club projects and competitions.',
      tools: 'Main tools: Arduino, Proteus, EasyEDA, Soldering.'
    },
    { 
      name: 'Mecha Unit', 
      icon: Code, 
      color: '#ec4899', 
      logo: 'mecha-logo.png',
      description: 'For those who love building, designing, and understanding how things work. Members work on mechanical prototypes, 3D models, and help maintain the club\'s technical projects.',
      tools: 'Main tools: SolidWorks, Fusion 360, AutoCAD, 3D Printing.'
    },
    { 
      name: 'Art Unit', 
      icon: Palette, 
      color: '#f59e0b', 
      logo: 'art-logo.png',
      description: 'Express your creativity and imagination! Members design artistic decorations, crafts, and visual setups for events and club spaces.',
      tools: 'Focus: Art, handmade design, and event decoration.'
    },
    { 
      name: 'Visuel Unit', 
      icon: Video, 
      color: '#10b981', 
      logo: 'media-logo.png',
      description: 'For those who love cameras, editing, and storytelling. Members handle content creation, photography, and video editing for the club\'s social media and events.',
      tools: 'Tools: Adobe Premiere Pro, Photoshop, Canva, After Effects.'
    },
    { 
      name: 'Care Unit', 
      icon: Users, 
      color: '#d6dd50ff', 
      logo: 'care-logo.png',
      description: 'For those who want to make a real impact in society. Members organize charity work, volunteering campaigns, and awareness events.',
      tools: 'Focus: Social impact, teamwork, and community development.'
    },
    { 
      name: 'Skills Unit', 
      icon: Sparkles, 
      color: '#8b5cf6', 
      logo: 'skills-logo.png',
      description: 'Where creativity meets professionalism! Members learn how to offer their technical and creative skills as freelancers while supporting the club\'s projects.',
      tools: 'Focus: Team collaboration, entrepreneurship, and real-world experience.'
    },
    { 
      name: 'Lingua Unit', 
      icon: Code, 
      color: '#f43f5e', 
      logo: 'lingua-logo.png',
      description: 'Perfect for language lovers and good communicators. Members improve the club\'s international communication, translations, and host linguistic or cultural workshops.',
      tools: 'Languages: English, French, Arabic, and more.'
    }
  ];

  return (
    <div className={styles.container}>
      {/* Animated Background */}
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

      <div className={styles.content}>
        {/* Left Side - Main Content */}
        <div className={styles.leftSide}>
          <div className={styles.header}>
            <div className={styles.titleWrapper}>
              <Sparkles className={styles.sparkleIcon} size={48} />
              <h1 className={styles.mainTitle}>STCB TEAMS </h1>
              <Sparkles className={styles.sparkleIcon} size={48} />
            </div>
          </div>

          {/* Teams Circle */}
          <div className={styles.teamsSection}>
            <div className={styles.teamsCircle}>
              {teams.map((team, index) => {
                const angle = (index * 360) / teams.length;
                return (
                  <div
                    key={team.name}
                    className={styles.teamBalloon}
                    onClick={() => setSelectedTeam(team)}
                    style={{
                      '--angle': `${angle}deg`,
                      '--delay': `${index * 0.1}s`,
                      borderColor: team.color
                    }}
                  >
                    <div 
                      className={styles.teamIcon}
                      style={{ backgroundColor: `${team.color}20`, borderColor: team.color }}
                    >
                      {/* Placeholder pour logo - remplace par <img src={team.logo} alt={team.name} /> */}
                      <img 
                        src={`/logos/${team.logo}`}
                        alt={team.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                      />
                    </div>
                    <h3 className={styles.teamName}>{team.name}</h3>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={onNavigate}
            className={styles.ctaButton}
          >
            <span className={styles.btnContent}>
              Go to Questions Part
              <ArrowRight className={styles.btnIcon} size={28} />
            </span>
            <div className={styles.btnHoverEffect}></div>
          </button>
        </div>

        {/* Right Side - Team Info or Welcome */}
        <div className={styles.rightSide}>
          <div className={styles.welcomeFrame}>
            {selectedTeam ? (
              <div className={styles.frameContent}>
                <div 
                  className={styles.teamColorBar}
                  style={{ backgroundColor: selectedTeam.color }}
                />
                <h2 className={styles.frameTeamTitle} style={{ color: selectedTeam.color }}>
                  {selectedTeam.name}
                </h2>
                <p className={styles.frameTeamDescription}>
                  {selectedTeam.description}
                </p>
                <div className={styles.frameTeamTools}>
                  <Sparkles size={20} style={{ color: selectedTeam.color }} />
                  <p>{selectedTeam.tools}</p>
                </div>
                <button 
                  className={styles.backButton}
                  onClick={() => setSelectedTeam(null)}
                  style={{ borderColor: selectedTeam.color, color: selectedTeam.color }}
                >
                  ← Back to Teams
                </button>
              </div>
            ) : (
              <div className={styles.frameContent}>
                <h1 className={styles.frameTitle}>
                  Welcome to <span className={styles.frameClubName}>STCB</span>
                </h1>
                <p className={styles.frameFullName}>Open Week Registration Form!</p>
                <div className={styles.frameStars}>
                  <Sparkles size={24} className={styles.frameStar} />
                  <Sparkles size={32} className={styles.frameStar} />
                  <Sparkles size={24} className={styles.frameStar} />
                </div>
                <p className={styles.frameDescription}>
                  Are you ready to explore your potential and join one of the most dynamic scientific clubs in the country?
                </p>
                <p className={styles.frameDescription}>
                  Through this form, we'll get to know you better — your background, interests, and ambitions — 
                  so we can help you find your place in our family.
                </p>
                <p className={styles.frameDescription}>
                  Please fill out this form carefully. Your answers will help us:
                </p>
                <ul className={styles.frameList}>
                  <li>✓ Understand your skills and personality</li>
                  <li>✓ Assign you to the most suitable Unit</li>
                  <li>✓ Discover future leaders and creators among you</li>
                </ul>
                <p className={styles.frameMission}>
                  Remember: this is not just a form — it's your first step toward innovation, teamwork, and discovery!
                </p>
                <p className={styles.frameSubtitle}>
                  Let's begin 🚀
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}