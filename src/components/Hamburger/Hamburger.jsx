 import React, {useState} from 'react';
import { Link } from 'react-router-dom';
import "./Hamburger.scss";
const Hamburger = () => {
    const [isOpen, setIsOpen]=useState(false);
    const toggleMenu=()=>{
      setIsOpen(!isOpen);
    }

    const closeMenu=()=>{
      setIsOpen(false);
    }
  return (
    <div className="hamburger-container">
      <div className={`hamburger ${isOpen ? "active" : ""}`} onClick={toggleMenu}>
            <div className="hamburgerLine"></div>
            <div className="hamburgerLine" ></div>
            <div className="hamburgerLine" ></div>
          </div>
          <ul className={`menu ${isOpen ? "open" : ""}`}>
               <Link to='/'> <li onClick= {closeMenu}>Naslovna</li></Link>
               <Link to='/knjige'><li onClick= {closeMenu}>knjige</li></Link>
                <Link to='/mangepokloni'><li onClick= {closeMenu}>Mange/pokloni</li></Link>
                <Link to='/preporuke'><li onClick= {closeMenu}>Preporuke</li></Link>
                <Link to='/klubcitalaca'><li onClick= {closeMenu}>Klub citalaca</li></Link>
               <Link to='/dogadjaji'><li onClick= {closeMenu}>Dogadjaji</li></Link> 
            </ul>
    </div>
  
  )
}


export default Hamburger
