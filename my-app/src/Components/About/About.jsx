import React from 'react'
import "./About.css"
import theme_pattern from "/home/bharath/Documents/R-Projects/Portfolio/my-app/src/assets/theme_pattern.svg"
import profile from "/home/bharath/Documents/R-Projects/Portfolio/my-app/src/assets/profile3.png"
import html from "/home/bharath/Documents/R-Projects/Portfolio/my-app/src/assets/html.png"
import css from "/home/bharath/Documents/R-Projects/Portfolio/my-app/src/assets/css.png"
import js from "/home/bharath/Documents/R-Projects/Portfolio/my-app/src/assets/js.webp"
import react from "/home/bharath/Documents/R-Projects/Portfolio/my-app/src/assets/react.png"
import python from "/home/bharath/Documents/R-Projects/Portfolio/my-app/src/assets/python.png"


function About() {
    return (
        <div id="about" className='about'>

            <div className="about-title">
                <h1>About Me</h1>
                <img src={theme_pattern} alt='gtr' />
            </div>

            <div className="about-section">

                <div className="about-left">
                    <img src={profile} alt='gtr' />
                </div>

                <div className="about-right">

                    <div className="about-para">
                        <h3><span>Who I Am</span></h3>
                        <p>I'm Venkata Bharath, a first-year ECE student at RGUKT RK Valley, expected to graduate in 2029. I'm passionate about technology and constantly exploring how software can solve real-world problems.</p>

                        <h3><span>What I Do</span></h3>
                        <p>I'm currently learning web development, focusing on the MERN stack. I've built simple projects like a crypto tracker, cooldrinks search app and an attendance calculator app that helped me understand core frontend skills and user interaction.</p>

                        <h3><span>What I Aim For</span></h3>
                        <p>My goal is to become a skilled full-stack developer and explore the field of Artificial Intelligence. I enjoy learning by building and collaborating, and I’m always looking forward to the next challenge that helps me grow.</p>
                    </div>

                </div>

            </div>

            <h1 id='skills' className='skills'>Skills</h1>

            <div className="about-skills">

                <div className="about-skill">
                    <img src={html} alt='gtr' />
                    <p>HTML</p>
                </div>
                <div className="about-skill">
                    <img src={css} alt='gtr' />
                    <p>CSS</p>
                </div> <div className="about-skill">
                    <img src={js} alt='gtr' />
                    <p>Java Script</p>
                </div>
                <div className="about-skill">
                    <img src={react} alt='gtr' />
                    <p>React JS</p>
                </div>
                <div className="about-skill">
                    <img src={python} alt='gtr' />
                    <p>PYTHON</p>
                </div>

            </div>

        </div>
    )
}

export default About
