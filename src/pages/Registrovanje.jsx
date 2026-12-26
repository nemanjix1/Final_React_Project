import React, { useState } from 'react'
import '../stylespages/Registrovanje.scss'

const Registrovanje = () => {
  const [formData, setFormData] = useState({
    ime: '',
    prezime: '',
    email: '',
    sifra: '',
    potvrdaSifre: '',
  })

  const [errors, setErrors] = useState({})
  const [successMessage,setSuccessMessage]=useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.ime.trim()) newErrors.ime = 'Ime je obavezno'
    if (!formData.prezime.trim()) newErrors.prezime = 'Prezime je obavezno'

    if (!formData.email.trim()) {
      newErrors.email = 'Email je obavezan'
    } else if (!formData.email.includes('@') || !formData.email.includes('.')) {
      newErrors.email = 'Email format nije ispravan'
    }

    if (!formData.sifra) {
      newErrors.sifra = 'Šifra je obavezna'
    } else if (formData.sifra.length < 6) {
      newErrors.sifra = 'Šifra mora imati najmanje 6 karaktera'
    }

    if (formData.potvrdaSifre !== formData.sifra) {
      newErrors.potvrdaSifre = 'Šifre se ne poklapaju'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      setSuccessMessage("Uspesna validacija")
    }
    else{
      setSuccessMessage("")    }
  }

  return (
    <div className="registrovanje">
      <h2>Dobrodošli na stranicu za registraciju</h2>
      <form onSubmit={handleSubmit}>
        
          <label htmlFor="ime">Ime:</label>
          <input
            type="text"
            id="ime"
            name="ime"
            value={formData.ime}
            onChange={handleChange}
          />
          {errors.ime && <p className="error">{errors.ime}</p>}
    

        <label htmlFor="prezime">Prezime:</label>
          <input
            type="text"
            id="prezime"
            name="prezime"
            value={formData.prezime}
            onChange={handleChange}
          />
          {errors.prezime && <p className="error">{errors.prezime}</p>}
        

        
          <label htmlFor='email'>Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        

        
          <label htmlFor='sifra'>Šifra:</label>
          <input
            type="password"
            id="sifra"
            name="sifra"
            value={formData.sifra}
            onChange={handleChange}
          />
          {errors.sifra && <p className="error">{errors.sifra}</p>}
        

        
          <label htmlFor='potvrdaSifre'>Potvrdite vašu šifru:</label>
          <input
            type="password"
            id="potvrdaSifre"
            name="potvrdaSifre"
            value={formData.potvrdaSifre}
            onChange={handleChange}
          />
          {errors.potvrdaSifre && <p className="error">{errors.potvrdaSifre}</p>}
        

        <button type="submit">Potvrdite vaše podatke</button>
        {successMessage && <p>{successMessage}</p>}
      </form>
    </div>
  )
}

export default Registrovanje



