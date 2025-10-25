import React from 'react'
import "./Services.css"
import theme_pattern from "../../assets/theme_pattern.svg"
import live_demo from "../../assets/arrow_icon.svg"

function Services() {
    return (
        <div id='projects' className='services'>

            <div className="servics-title">
                <h1>My Projects</h1>
                {/* <img src={theme_pattern} alt="gtr" /> */}
            </div>

            <div className="services-sec">

                <div className="service">
                    <h2>Crypto Tracker App</h2>
                    <p>A React-based web application that displays real-time cryptocurrency prices and market stats using a public API. Includes search and filter features for quick access to specific coins.</p>
                    <p className='techstack'>Tech stack : HTML, CSS, React JS</p>
                    <a href='https://bharathgcrypto.netlify.app/' target='blank'><img src={live_demo} alt='gtr'/></a>
                </div>
                <div className="service">
                    <h2>Doctor Appointment Booking App</h2>
                    <p>A desktop-based Doctor Appointment web app with features like doctor filtering by category, schedule viewing, and appointment booking. Designed a clean interface for a smooth user experience.</p>
                    <p className='techstack'>Tech stack : HTML, Tailwind CSS, React JS</p>
                    <a href='https://bharathg-doctor-app.netlify.app/' target='blank'><img src={live_demo} alt='gtr'/></a>
                </div>
                <div className="service">
                    <h2>Hostel Booking Web Application</h2>
                    <p>Developed a desktop-based Hostel Booking web app with secure login, room browsing, facility details, and check-in/check-out features. Designed an intuitive interface for seamless booking and user experience.</p>
                    <p className='techstack'>Tech stack : HTML, CSS, React JS</p>
                    <a href='https://bharathg-hostel-app.netlify.app/' target='blank'><img src={live_demo} alt='gtr'/></a>
                </div>
                <div className="service">
                    <h2>Quiz App</h2>
                    <p>A simple and engaging web app with a set of 5 multiple-choice questions. Users can select answers, get instant feedback, and view their final score at the end.</p>
                    <p className='techstack'>Tech stack : HTML, CSS, React JS</p>
                    <a href='https://bharathgquizgame.netlify.app/' target='blank'><img src={live_demo} alt='gtr'/></a>
                </div>

                

            </div>

        </div>
    )
}

export default Services
