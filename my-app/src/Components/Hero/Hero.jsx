import React from 'react';
import "./Hero.css";
import profile from "../../assets/hero.png"


function Hero() {
    return (
        <div id='home' className='hero'>

            <img src={profile} alt="gtr" />
            <h1><span>I'm Bharath G,</span> passionate about MERN stack and AI Enthusiastic</h1>
            <p>I'm a frontend developer, student at RGUKT RK Valley.</p>

            <div className="hero-connect"><a href='#contact'>Connect with Me</a></div>
        </div>
    )
}

export default Hero
