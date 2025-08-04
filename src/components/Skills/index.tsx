import { useState, useEffect } from 'react';
import styles from './Skills.module.css';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('skills');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const skills = [
    { 
      category: 'Frontend', 
      items: [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 90 },
        { name: 'JavaScript', level: 88 },
        { name: 'TypeScript', level: 85 },
        { name: 'React.js', level: 92 },
        { name: 'Redux', level: 80 },
        { name: 'Next.js', level: 90 }
      ]
    },
    { 
      category: 'Backend', 
      items: [
        { name: 'Node.js', level: 88 },
        { name: 'Express.js', level: 85 },
        { name: 'MongoDB', level: 82 },
        { name: 'Socket.IO', level: 78 },
        { name: 'WebRTC', level: 75 }
      ]
    },
    { 
      category: 'DevOps', 
      items: [
        { name: 'AWS Amplify', level: 85 },
        { name: 'AWS Elastic Beanstalk', level: 80 },
        { name: 'GitHub', level: 90 }
      ]
    },
    { 
      category: 'UI Libraries', 
      items: [
        { name: 'Chakra UI', level: 88 },
        { name: 'MUI', level: 82 },
        { name: 'Tailwind CSS', level: 92 },
        { name: 'Radix UI', level: 78 }
      ]
    },
    { 
      category: 'APIs & Tools', 
      items: [
        { name: 'OpenAI API', level: 85 },
        { name: 'Cloudinary', level: 80 },
        { name: 'Supabase', level: 75 },
        { name: 'JWT', level: 88 },
        { name: 'OAuth 2.0', level: 82 }
      ]
    },
    { 
      category: 'Testing', 
      items: [
        { name: 'Cypress', level: 75 },
        { name: 'Zest', level: 70 }
      ]
    },
  ];

  return (
    <section id="skills" className={`section ${styles.skills}`}>
      <div className="container">
        <h2 className={styles.title}>Skills</h2>
        <div className={styles.grid}>
          {skills.map((skill, index) => (
            <div 
              key={skill.category} 
              className={`${styles.card} ${isVisible ? styles.animate : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className={styles.category}>{skill.category}</h3>
              <div className={styles.skillsList}>
                {skill.items.map((item, itemIndex) => (
                  <div key={item.name} className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <span className={styles.skillName}>{item.name}</span>
                      <span className={styles.skillLevel}>{item.level}%</span>
                    </div>
                    <div className={styles.progressBar}>
                      <div 
                        className={styles.progressFill}
                        style={{ 
                          width: isVisible ? `${item.level}%` : '0%',
                          transitionDelay: `${(index * 0.1) + (itemIndex * 0.05)}s`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills; 