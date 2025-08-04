import styles from './About.module.css';

const About = () => {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <h2 className={styles.title}>About Me</h2>
        <div className={styles.content}>
          <p className={styles.description}>
            Highly motivated Full Stack Developer with over 3 years of experience crafting interactive and scalable user interfaces and robust backend systems. Proven ability to leverage modern web technologies and frameworks to deliver exceptional end-to-end software solutions. Meticulous attention to detail ensures clean, efficient code across the entire technology stack. Passionate learner who thrives in fast-paced environments, consistently demonstrating strong problem-solving skills and a commitment to exceeding expectations.
          </p>
          <div className={styles.details}>
            <div className={styles.detail}>
              <h3>Frontend Development</h3>
              <p>Creating responsive and interactive user interfaces using React, Next.js, TypeScript, and modern UI libraries</p>
            </div>
            <div className={styles.detail}>
              <h3>Backend Development</h3>
              <p>Building robust APIs and server-side applications with Node.js, Express.js, and MongoDB</p>
            </div>
            <div className={styles.detail}>
              <h3>DevOps & Cloud</h3>
              <p>Deploying applications using AWS Amplify, Elastic Beanstalk, and implementing CI/CD pipelines</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 