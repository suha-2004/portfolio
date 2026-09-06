import { motion } from "framer-motion";

import {
  Brain,
  Code2,
  Sparkles,
  Layers3,
  Target,
  Rocket
} from "lucide-react";


function About() {

  return (

    <section
      id="about"
      className="about"
    >

      {/* SECTION HEADING */}

      <motion.div
        className="about-heading"

        initial={{
          opacity: 0,
          y: 40
        }}

        whileInView={{
          opacity: 1,
          y: 0
        }}

        viewport={{
          once: true,
          amount: 0.2
        }}

        transition={{
          duration: 0.7
        }}
      >

        <span className="about-label">
          GET TO KNOW ME
        </span>

        <h2>
          About Me
        </h2>

        <p>
          A little about my journey, interests and what I love building.
        </p>

      </motion.div>


      {/* MAIN ABOUT CARD */}

      <motion.div
        className="about-main-card"

        initial={{
          opacity: 0,
          y: 60
        }}

        whileInView={{
          opacity: 1,
          y: 0
        }}

        viewport={{
          once: true,
          amount: 0.15
        }}

        transition={{
          duration: 0.8
        }}
      >


        {/* LEFT CONTENT */}

        <div className="about-content">

          <div className="about-intro">

            <span className="about-wave">
              👋
            </span>

            <span>
              Hello, I'm Suha
            </span>

          </div>


          <h3>
            Computer Science Student
            <span> & </span>
            Aspiring AI Developer
          </h3>


          <p className="about-description">

            I'm a Computer Science Engineering student passionate
            about building technology that solves real-world problems.
            My interests span across Artificial Intelligence,
            Machine Learning, Generative AI and Full Stack Development.

          </p>


          <p className="about-description">

            I enjoy taking an idea from concept to a working application.
            Through projects and internships, I've been exploring
            different technologies while continuously improving my
            programming and problem-solving skills.

          </p>


          {/* HIGHLIGHTS */}

          <div className="about-highlights">

            <div className="about-highlight">

              <div className="highlight-icon">
                <Brain size={19} />
              </div>

              <div>
                <strong>
                  AI & ML
                </strong>

                <span>
                  Building intelligent applications
                </span>
              </div>

            </div>


            <div className="about-highlight">

              <div className="highlight-icon">
                <Code2 size={19} />
              </div>

              <div>
                <strong>
                  Full Stack
                </strong>

                <span>
                  Creating practical web applications
                </span>
              </div>

            </div>


            <div className="about-highlight">

              <div className="highlight-icon">
                <Sparkles size={19} />
              </div>

              <div>
                <strong>
                  Generative AI
                </strong>

                <span>
                  Exploring LLMs and RAG systems
                </span>
              </div>

            </div>


            <div className="about-highlight">

              <div className="highlight-icon">
                <Target size={19} />
              </div>

              <div>
                <strong>
                  Problem Solving
                </strong>

                <span>
                  Learning through challenges
                </span>
              </div>

            </div>

          </div>

        </div>


        {/* RIGHT SIDE */}

        <motion.div
          className="about-side"

          initial={{
            opacity: 0,
            x: 40
          }}

          whileInView={{
            opacity: 1,
            x: 0
          }}

          viewport={{
            once: true
          }}

          transition={{
            duration: 0.7,
            delay: 0.2
          }}
        >

          {/* TOP ICON */}

          <div className="about-side-icon">

            <Rocket size={25} />

          </div>


          <span className="about-side-label">
            CURRENT FOCUS
          </span>


          <h4>
            Learning.
            <br />
            Building.
            <br />
            Growing.
          </h4>


          <p>
            Exploring modern technologies and turning
            what I learn into real projects.
          </p>


          {/* CURRENTLY LEARNING */}

          <div className="learning-box">

            <div className="learning-title">

              <Layers3 size={16} />

              <span>
                Currently Learning
              </span>

            </div>


            <div className="learning-tags">

              <span>Python</span>

              <span>React</span>

              <span>AI / ML</span>

              <span>LLMs</span>

              <span>RAG</span>

              <span>Backend</span>

            </div>

          </div>

        </motion.div>


      </motion.div>


      {/* BOTTOM STATS */}

      <div className="about-stats">


        <motion.div
          className="about-stat"

          initial={{
            opacity: 0,
            y: 30
          }}

          whileInView={{
            opacity: 1,
            y: 0
          }}

          viewport={{
            once: true
          }}

          transition={{
            delay: 0.1
          }}
        >

          <strong>
            5+
          </strong>

          <span>
            Projects Built
          </span>

        </motion.div>


        <motion.div
          className="about-stat"

          initial={{
            opacity: 0,
            y: 30
          }}

          whileInView={{
            opacity: 1,
            y: 0
          }}

          viewport={{
            once: true
          }}

          transition={{
            delay: 0.2
          }}
        >

          <strong>
            AI
          </strong>

          <span>
            & ML Focus
          </span>

        </motion.div>


        <motion.div
          className="about-stat"

          initial={{
            opacity: 0,
            y: 30
          }}

          whileInView={{
            opacity: 1,
            y: 0
          }}

          viewport={{
            once: true
          }}

          transition={{
            delay: 0.3
          }}
        >

          <strong>
            Full
          </strong>

          <span>
            Stack Development
          </span>

        </motion.div>


        <motion.div
          className="about-stat"

          initial={{
            opacity: 0,
            y: 30
          }}

          whileInView={{
            opacity: 1,
            y: 0
          }}

          viewport={{
            once: true
          }}

          transition={{
            delay: 0.4
          }}
        >

          <strong>
            ∞
          </strong>

          <span>
            Curiosity to Learn
          </span>

        </motion.div>


      </div>

    </section>

  );

}


export default About;