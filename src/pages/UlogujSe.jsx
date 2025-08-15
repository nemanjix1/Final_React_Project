import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import '../stylespages/UlogujSe.scss'

const UlogujSe = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}

    
    if (!email) {
      newErrors.email = 'Email je obavezan.'
    } else if (!email.includes('@') || !email.includes('.')) {
      newErrors.email = 'Email mora sadržati @ i tačku.'
    } else {
      const atIndex = email.indexOf('@')
      const dotIndex = email.lastIndexOf('.')
      if (atIndex < 1 || dotIndex < atIndex + 2 || dotIndex >= email.length - 1) {
        newErrors.email = 'Email format nije ispravan.'
      }
    }

    
    if (!password) {
      newErrors.password = 'Lozinka je obavezna.'
    } else if (password.length < 6) {
      newErrors.password = 'Lozinka mora imati najmanje 6 karaktera.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
     alert('dobrodosli u logovanje')
      setEmail([]);
      setPassword([])
    }
  }

  return (
    <div className="ulogujse">
      <h2>LogIn stranica</h2>
      <form onSubmit={handleSubmit}>
        <label>Email:</label>
        <input
          type="text"
          placeholder="Unesi email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <label>Lozinka:</label>
        <input
          type="password"
          placeholder="Unesi lozinku"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit">Uloguj se</button>
      </form>

      <Link to="/registrovanje">
        <span>Molim vas, registrujte se</span>
      </Link>
      <p>Zaboravljena šifra</p>
    </div>
  )
}

export default UlogujSe
