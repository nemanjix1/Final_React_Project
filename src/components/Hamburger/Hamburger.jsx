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
      <button type="button"
              aria-label="otvaranje hamburger menija"
              aria-expanded={isOpen} 
             className="hamburger" onClick={toggleMenu}>
            <span className="hamburgerLine"></span>
            <span className="hamburgerLine" ></span>
            <span className="hamburgerLine" ></span>
          </button>
          <nav className={`menu ${isOpen ? "open" : ""}`}>
            <button type="button"
                    aria-label="zatvaranje hamburger menija"
                    className="close-menu"
                    onClick={closeMenu}>
                      x

            </button>

             <ul>
                <li><Link to='/' onClick= {closeMenu}>Naslovna</Link></li>
                <li><Link to='/knjige' onClick= {closeMenu}>knjige</Link></li>
                <li><Link to='/mangepokloni' onClick= {closeMenu}>Mange/pokloni</Link></li>
                <li><Link to='/preporuke' onClick= {closeMenu}>Preporuke</Link></li>
                <li><Link to='/klubcitalaca' onClick= {closeMenu}>Klub citalaca</Link></li>
                <li><Link to='/dogadjaji' onClick= {closeMenu}>Dogadjaji</Link> </li>
            </ul>
          </nav>
         
    </div>
  
  )
}


export default Hamburger
