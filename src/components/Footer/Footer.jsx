import React from 'react';
import {Link} from 'react-router-dom';
import './Footer.scss'

const Footer = () => {
  return (
    <div className='footer'>
        <div className="firstrow">
            <div className="left-side">
                  <ul>
        <Link to='/'> <li>Naslovna</li></Link>
        <Link to='/knjige'><li>knjige</li></Link>
        <Link to='/pokloni'><li>Pokloni/igracke</li></Link>
        <Link to='/preporuke'><li>Preporuke</li></Link>
        <Link to='/klubcitalaca'><li>Klub citalaca</li></Link>
        <Link to='/dogadjaji'><li>Dogadjaji</li></Link> 
                 </ul>
                 </div>
            <div className="rightside">
                <ul>
                   <Link to='/uslovikoriscenja'> <li>Uslovi koriscenja</li></Link>
                    <Link to='/aboutUs'><li>O nama</li></Link>
                    <Link to='/naseprodavnice'><li>Nase prodavnice</li></Link>
                   <Link to='/karijera'> <li>Karijera</li></Link>  
                   <Link to='/kontakt'> <li>Kontaktirajte nas</li></Link>
                </ul>
            
            </div>
            </div>
            <div className="secondrow">
                <p>BOOKDREAM d.o.o Ulica Svemirska br 4 Beograd</p>
                <div className="social">
                    <i className="fa-brands fa-facebook"></i>
                    <i className="fa-brands fa-instagram"></i>
                    <i className="fa-brands fa-twitter"></i>
                    <i className="fa-brands fa-youtube"></i>
                </div>
               
            </div>
        </div>
      
    
  )
}

export default Footer
