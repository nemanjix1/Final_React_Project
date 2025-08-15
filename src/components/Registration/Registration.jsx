import React from 'react'
import './Registration.scss'
import {Link } from 'react-router-dom'

const Registration=()=>{

  return (
      <div className="registration">
        <Link to='/registrovanje'><p>Registruj se</p></Link>
        <div className="lineBetween"></div>
        <Link to='/ulogovati'><p>Uloguj se</p></Link>
      </div>
  )
}

export default Registration
