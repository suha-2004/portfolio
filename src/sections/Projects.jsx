import { motion } from "framer-motion";

import {
  Users,
  Coffee,
  Bot,
  ClipboardList,
  ExternalLink,
  BarChart3,
} from "lucide-react";


function Projects() {

  const projects = [

    // 1. CRYPTOCURRENCY PRICE PREDICTION
    {
      icon: "₿",

      title: "Cryptocurrency Price Prediction",

      badge: <BarChart3 />,

      description:
        "An AI-powered cryptocurrency forecasting platform using LSTM deep learning to analyze historical market data and generate hourly price predictions.",

      tech: [
        "Python",
        "TensorFlow",
        "LSTM",
        "Streamlit",
        "Pandas",
      ],

      features: [
        "Hourly cryptocurrency forecasting",
        "LSTM deep learning model",
        "Live Binance market prices",
        "Interactive prediction dashboard",
      ],

      status: "AI & Machine Learning",

      github:
        "https://github.com/suha-2004/CryptoPricePrediction",

      live:
        "https://cryptoforecastai.streamlit.app/",
    },


    // 2. SOCIAL MEDIA APP
    {
      icon: "👥",

      title: "Social Media App",

      badge: <Users />,

      description:
        "A full-stack MERN social media platform where users can securely authenticate, create posts, interact with content, and manage their profiles.",

      tech: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "JWT",
      ],

      features: [
        "Secure JWT authentication",
        "Create and manage posts",
        "User profile management",
        "Responsive user interface",
      ],

      status: "MERN Stack",

      github:
        "https://github.com/suha-2004",

      live:
        "https://social-media-frontend-kmgh.onrender.com",
    },


    // 3. PROJECT MANAGEMENT TOOL
    {
      icon: "📋",

      title: "Project Management Tool",

      badge: <ClipboardList />,

      description:
        "A collaborative project management platform designed to organize projects, manage tasks, track progress, and improve team productivity.",

      tech: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "JWT",
      ],

      features: [
        "Project management dashboard",
        "Task creation and tracking",
        "Project progress monitoring",
        "Secure authentication system",
      ],

      status: "Full Stack",

      github:
        "https://github.com/suha-2004",

      live:
        "https://project-management-frontend-jhvh9.onrender.com",
    },


    // 4. SMART CAFE
    {
      icon: "☕",

      title: "Smart Cafe Ordering & Billing",

      badge: <Coffee />,

      description:
        "A web-based cafe management system that simplifies menu management, customer ordering, billing, and daily cafe operations.",

      tech: [
        "Python",
        "Flask",
        "MySQL",
        "HTML",
        "CSS",
      ],

      features: [
        "Digital menu management",
        "Customer order processing",
        "Automated bill generation",
        "Cafe management workflow",
      ],

      status: "Web Application",

      github:
        "https://github.com/suha-2004",

      live: null,
    },


    // 5. SMART CHEF RAG
    {
      icon: "👨‍🍳",

      title: "Smart Chef — RAG Assistant",

      badge: <Bot />,

      description:
        "An AI-powered cooking assistant using Retrieval-Augmented Generation to provide context-aware recipe guidance and intelligent cooking recommendations.",

      tech: [
        "Python",
        "RAG",
        "LLM",
        "Streamlit",
        "Generative AI",
      ],

      features: [
        "AI-powered cooking assistant",
        "Retrieval-Augmented Generation",
        "Context-aware recipe guidance",
        "Interactive conversational interface",
      ],

      status: "Generative AI",

      github:
        "https://github.com/suha-2004",

      live:
        "https://smartchef-rag-app.streamlit.app/",
    },

  ];


  return (

    <section
      id="projects"
      className="projects"
    >

      {/* SECTION HEADING */}

      <motion.h2
        initial={{
          opacity: 0,
          y: 50,
        }}

        whileInView={{
          opacity: 1,
          y: 0,
        }}

        viewport={{
          once: true,
          amount: 0.2,
        }}

        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
      >
        Featured Projects
      </motion.h2>


      {/* SECTION SUBTITLE */}

      <motion.p
        className="project-subtitle"

        initial={{
          opacity: 0,
          y: 30,
        }}

        whileInView={{
          opacity: 1,
          y: 0,
        }}

        viewport={{
          once: true,
          amount: 0.2,
        }}

        transition={{
          duration: 0.6,
          delay: 0.2,
        }}
      >
        A collection of AI, Machine Learning and Full Stack
        applications built to solve real-world problems.
      </motion.p>


      {/* PROJECT GRID */}

      <div className="project-grid">

        {projects.map((project, index) => (

          <motion.div
            className="project-card"
            key={index}

            initial={{
              opacity: 0,
              y: 70,
              scale: 0.96,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}

            viewport={{
              once: true,
              amount: 0.15,
            }}

            transition={{
              duration: 0.65,
              delay: index * 0.1,
              ease: "easeOut",
            }}

            whileHover={{
              y: -10,
            }}
          >

            {/* PROJECT HEADER */}

            <div className="project-header">

              <div className="project-title">

                <span className="project-icon">
                  {project.icon}
                </span>

                <h3>
                  {project.title}
                </h3>

              </div>


              <div className="project-badge">
                {project.badge}
              </div>

            </div>


            {/* DESCRIPTION */}

            <p className="project-description">
              {project.description}
            </p>


            {/* TECHNOLOGIES */}

            <div className="project-tech">

              {project.tech.map((item, i) => (

                <span key={i}>
                  {item}
                </span>

              ))}

            </div>


            {/* FEATURES */}

            <ul className="project-features">

              {project.features.map((feature, i) => (

                <li key={i}>

                  <span className="feature-symbol">
                    ✦
                  </span>

                  {feature}

                </li>

              ))}

            </ul>


            {/* PROJECT FOOTER */}

            <div className="project-footer">

              {/* STATUS */}

              <span className="project-status">

                <span className="status-dot"></span>

                {project.status}

              </span>


              {/* BUTTONS */}

              <div className="project-actions">

                {/* GITHUB BUTTON */}

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="github-button"
                >
                  <span className="github-icon">
                    ●
                  </span>

                  GitHub
                </a>


                {/* LIVE DEMO BUTTON */}

                {project.live && (

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="demo-button"
                  >

                    <span>
                      Live Demo
                    </span>

                    <ExternalLink size={15} />

                  </a>

                )}

              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </section>

  );

}


export default Projects;