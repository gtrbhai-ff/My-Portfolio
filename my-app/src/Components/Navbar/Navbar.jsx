import React, { useRef, useState } from 'react'
import "./Navbar.css"
import menu_open from "../../assets/menu_open.svg"
import menu_close from "../../assets/menu_close.svg"
// import { AnchorLink } from "react-anchor-link-smooth-scroll"
// import logo from "../../assets/gb.png"
// import underline from "../../assets/nav_underline.svg"

const Navbar = () => {

  // const [menu, setmenu] = useState("")
  const menuRef = useRef();

  const openmenu = () => {
    menuRef.current.style.right = "0"
  }

  const closemenu = () => {
    menuRef.current.style.right = "-350px"
  }

  return (
    <div className="navbar">

      {/* <img src={logo} alt='gtr'/> */}
      <a href='#home'><h1>BHARATH G</h1></a>
      
      <img src={menu_open} alt='gtr' className='nav-mob-open' onClick={openmenu}/>

      <ul className='navmenu' ref={menuRef}>
        
          <img src={menu_close} alt='gtr' className='nav-mob-close' onClick={closemenu}/>

        <li><a href='#home'>Home</a></li>
        <li><a href='#about'>About Me</a></li>
        <li><a href='#skills'>Skills</a></li>
        <li><a href='#projects'>Projects</a></li>
        <li><a href='#education'>Education</a></li>
      </ul>

      <div className="nav-connect"><a href='#contact'>Contact with Me</a></div>

    </div>
  )
}

export default Navbar
