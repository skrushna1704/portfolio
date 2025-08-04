import { useState } from 'react';
import Image from 'next/image';
import styles from './Projects.module.css';
import LearnLoop from '../../../public/images/learnloop.png'
import Ecomm from '../../../public/images/ecomm.png'
import Weather from '../../../public/images/weather.png'
import Todo from '../../../public/images/todo.png'

const Projects = () => {
  const [activeImage, setActiveImage] = useState(0);

  const projects = [
    {
      title: 'LearnLoop',
      description: 'A comprehensive peer-to-peer skill exchange platform where users can teach and learn skills from each other. Features real-time messaging, video calling, AI-powered chatbot, and secure authentication.',
      images: [LearnLoop, LearnLoop, LearnLoop], // Using same image for demo, replace with actual screenshots
      technologies: ['Next.js 15', 'React 19', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'WebRTC', 'TypeScript', 'Tailwind CSS', 'AWS', 'OpenAI API'],
      liveUrl: 'https://www.learnloop.world',
      githubUrl: 'https://github.com/skrushna1704/learnloop',
      features: [
        'Real-time messaging and video calling using Socket.IO and WebRTC',
        'AI-powered chatbot assistant using OpenAI API',
        'Secure authentication with JWT, Google OAuth 2.0, and email verification',
        'File upload system with Cloudinary and Supabase',
        'Responsive UI with dark mode support and advanced loading states',
        'Deployed on AWS with global CDN and auto-scaling backend'
      ]
    },
    {
      title: 'E-Bazzar',
      description: 'A full-stack e-commerce web application with user authentication, product management, and payment integration.',
      images: [Ecomm, Ecomm, Ecomm], // Using same image for demo
      technologies: ['Next.js', 'MongoDB', 'Chakra UI', 'Express.js', 'JWT'],
      liveUrl: 'https://e-bazzar.vercel.app',
      githubUrl: 'https://github.com/skrushna1704/e-bazzar',
    },
    {
      title: 'Weather App',
      description: 'A responsive weather application that displays current weather conditions and forecasts for any location.',
      images: [Weather, Weather, Weather], // Using same image for demo
      technologies: ['Next.js', 'Tailwind CSS', 'Weather API'],
      liveUrl: 'https://weather-app-next.vercel.app',
      githubUrl: 'https://github.com/skrushna1704/weather-app',
    },
    {
      title: "Todo App",
      description: 'A feature-rich todo application with task management, categories, and local storage persistence.',
      images: [Todo, Todo, Todo], // Using same image for demo
      technologies: ['React', 'Tailwind CSS', 'Local Storage'],
      liveUrl: 'https://todo-app-react.vercel.app',
      githubUrl: 'https://github.com/skrushna1704/todo-app',
    },
  ];

  return (
    <section id="projects" className={`section ${styles.projects}`}>
      <div className="container">
        <h2 className={styles.title}>Projects</h2>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.imageWrapper}>
                <div className={styles.imageContainer}>
                  <Image
                    src={project.images[activeImage]}
                    alt={project.title}
                    width={500}
                    height={300}
                    className={styles.mainImage}
                  />
                  <div className={styles.imageOverlay}>
                    <div className={styles.imageControls}>
                      {project.images.map((_, imgIndex) => (
                        <button
                          key={imgIndex}
                          className={`${styles.imageDot} ${imgIndex === activeImage ? styles.active : ''}`}
                          onClick={() => setActiveImage(imgIndex)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className={styles.imageGallery}>
                  {project.images.map((image, imgIndex) => (
                    <div
                      key={imgIndex}
                      className={`${styles.thumbnail} ${imgIndex === activeImage ? styles.active : ''}`}
                      onClick={() => setActiveImage(imgIndex)}
                    >
                      <Image
                        src={image}
                        alt={`${project.title} screenshot ${imgIndex + 1}`}
                        width={80}
                        height={60}
                        className={styles.thumbnailImage}
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className={styles.content}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>
                {project.features && (
                  <div className={styles.features}>
                    <h4>Key Features:</h4>
                    <ul>
                      {project.features.map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className={styles.technologies}>
                  {project.technologies.map((tech) => (
                    <span key={tech} className={styles.tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className={styles.links}>
                  <a href={project.liveUrl} className="button button-primary" target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </a>
                  <a href={project.githubUrl} className="button button-outline" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects; 