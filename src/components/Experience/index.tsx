import styles from './Experience.module.css';

const Experience = () => {
  const experiences = [
    {
      title: 'Full Stack & Frontend Developer',
      company: 'Enterprise Minds, Inc',
      period: 'Sep 2022 - Present',
      description: 'Working on multiple projects including Beckn Protocol and Codelense.',
      projects: [
        {
          name: 'Beckn Protocol',
          description: 'Beckn Protocol is a set of specifications consisting of APIs, data models, reference architecture, transaction mechanisms, and global standards that, when adopted by digital platforms, enable the creation of decentralized networks.',
          achievements: [
            'Developed multiple Beckn Application Platforms (BAPs) for different communities, working on mobility, retail, and tourism applications',
            'Built robust backend services using Node.js and Express.js to handle Beckn protocol specifications and API integrations',
            'Designed and implemented RESTful APIs for seamless communication between BAPs and Beckn Provider Platforms (BPPs)',
            'Integrated MongoDB databases to manage transaction data, user profiles, and application state across different domains',
            'Implemented middleware for authentication, data validation, and error handling to ensure secure and reliable API operations',
            'Contributed to the development of reusable components that enhanced consistency and efficiency of BAPs',
            'Played a key role in architectural decisions impacting the scalability of the Beckn protocol',
            'Provided on-call support for critical issues and conducted root cause analysis for incident resolution'
          ]
        },
        {
          name: 'Codelense',
          description: 'Codelense is a groundbreaking tool designed for developers to enhance web application insights. It allows effortless capture and understanding of everything unfolding on a website. It provides session replay and analysis to identify root causes of problems.',
          achievements: [
            'Developed a responsive website optimized for both desktop and mobile devices, increasing user engagement',
            'Implemented a single-page application using React and Redux, improving performance and usability',
            'Built comprehensive backend infrastructure using Node.js and Express.js to handle real-time data processing and storage',
            'Designed and developed RESTful APIs for session recording, error tracking, and analytics data management',
            'Implemented real-time WebSocket connections for live session monitoring and instant error notifications',
            'Managed MongoDB databases for storing session recordings, error logs, network interactions, and user analytics data',
            'Built data aggregation and analysis services to process large volumes of application monitoring data',
            'Implemented caching strategies and database optimization techniques to handle high-throughput data collection scenarios',
            'Utilized HTML, CSS, JavaScript, and React.js to create dynamic, interactive user interfaces',
            'Integrated full-stack components for seamless data flow between frontend and backend services in real-time user tracking scenarios'
          ]
        }
      ]
    },
    {
      title: 'Trainee Software Engineer',
      company: 'Enterprise Minds, Inc',
      period: 'Apr 2022 - Aug 2022',
      description: 'Gained hands-on experience in modern web development technologies and best practices.',
      achievements: [
        'Gained hands-on experience in technologies like React.js, JavaScript, HTML5, CSS3, and Sass',
        'Focused on implementing web development fundamentals, collaborating with teams to ensure quality and accuracy',
        'Improved the overall user experience by making necessary changes based on grammar and functionality requirements'
      ],
    },
  ];

  return (
    <section id="experience" className={`section ${styles.experience}`}>
      <div className="container">
        <h2 className={styles.title}>Experience</h2>
        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <div key={index} className={styles.timelineItem}>
              <div className={styles.content}>
                <h3 className={styles.jobTitle}>{exp.title}</h3>
                <p className={styles.company}>{exp.company}</p>
                <p className={styles.period}>{exp.period}</p>
                <p className={styles.description}>{exp.description}</p>
                
                {exp.projects ? (
                  exp.projects.map((project, pIndex) => (
                    <div key={pIndex} className={styles.project}>
                      <h4 className={styles.projectName}>{project.name}</h4>
                      <p className={styles.projectDescription}>{project.description}</p>
                      <ul className={styles.achievements}>
                        {project.achievements.map((achievement, i) => (
                          <li key={i}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  ))
                ) : (
                  <ul className={styles.achievements}>
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience; 