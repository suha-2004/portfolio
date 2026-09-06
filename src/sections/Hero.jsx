import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowDown,
} from "react-icons/fa";

import profile from "../assets/profile.png";

function Hero() {
  return (
    <section id="home" className="hero">

      {/* Background decorative elements */}
      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      <div className="hero-container">

        {/* LEFT CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >

          <div className="hero-intro">
            <span className="intro-line"></span>
            <span>HELLO, I'M</span>
          </div>

          <h1>
            Suha <span>I A</span>
          </h1>

          <div className="hero-role">
            <TypeAnimation
              sequence={[
                "AI & Machine Learning Student",
                2000,
                "Full Stack Developer",
                2000,
                "Machine Learning Enthusiast",
                2000,
                "Building Intelligent Applications",
                2000,
              ]}
              speed={45}
              repeat={Infinity}
            />
          </div>

          <p className="hero-description">
            Computer Science Engineering student passionate about
            Artificial Intelligence, Machine Learning, and Full Stack
            Development. I love turning ideas into practical and
            intelligent digital solutions.
          </p>

          <div className="hero-actions">

            <a
              href="/suha_latest resume.pdf"
              className="primary-button"
              download
            >
              Download Resume
            </a>

            <a href="#projects" className="secondary-button">
              View My Work
            </a>

          </div>

          <div className="hero-socials">

            <a
              href="https://github.com/suha-2004"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/suha-i-a-a769ab358/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=suhaia2004@gmail.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>

          </div>

        </motion.div>


        {/* RIGHT IMAGE */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1,
            delay: 0.2,
          }}
        >

          <div className="image-orbit orbit-one"></div>
          <div className="image-orbit orbit-two"></div>

          <div className="profile-glow"></div>

          <div className="profile-wrapper">

            <div className="profile-border">

              <img
                src={profile}
                alt="Suha"
                className="profile-image"
              />

            </div>

          </div>

          {/* Floating cards */}

          <motion.div
            className="floating-card card-ai"
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span>✦</span>
            <div>
              <strong>AI / ML</strong>
              <small>Building Intelligence</small>
            </div>
          </motion.div>


          <motion.div
            className="floating-card card-code"
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span>&lt;/&gt;</span>
            <div>
              <strong>Developer</strong>
              <small>Full Stack</small>
            </div>
          </motion.div>

        </motion.div>

      </div>


      {/* Bottom scroll indicator */}

      <motion.a
        href="#about"
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span>Scroll to explore</span>
        <FaArrowDown />
      </motion.a>

    </section>
  );
}

export default Hero;