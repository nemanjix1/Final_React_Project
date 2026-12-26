import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {MemoryRouter} from 'react-router'
import App from './App';
import './Index.scss'



test('renders search input', () => {
  render(<MemoryRouter><App /></MemoryRouter>);
  const searchElement = screen.getByRole('searchbox');
  expect(searchElement).toBeInTheDocument();
});


test('updates text after typing', async()=>{


  render(<MemoryRouter><App /></MemoryRouter>)

  const input=screen.getByRole('searchbox')

  userEvent.type(input, 'Sapiens');

  expect(input).toHaveValue('Sapiens')
})

test('existing text after typing', async()=>{
  render(<MemoryRouter><App /></MemoryRouter>)
  const input=screen.getByRole('searchbox')
  userEvent.type(input, 'Sapiens');
  const book = screen.getByRole('heading', {
    name: 'Sapiens',
    level: 3
  });

 

  expect(book).toBeInTheDocument()
})

test('hides unrelated books after searching for Sapiens', async()=>{
  render(<MemoryRouter><App /></MemoryRouter>) 
  const input=screen.getByRole('searchbox')
  userEvent.type(input, 'Sapiens'); 
  const book=screen.queryByRole('heading',{
    name:'Hari Poter i kamen mudrosti',
    level: 3
  });
  expect(book).not.toBeInTheDocument()
})

test('renders registration page', ()=>{
  render(
  <MemoryRouter initialEntries={['/registrovanje']}>
    <App />
  </MemoryRouter>);
    const registrationHeading=screen.getByRole('heading',{
    name:'Dobrodošli na stranicu za registraciju',
    level: 2
  });
  expect(registrationHeading).toBeInTheDocument()
})

test('shows error when passwords do not match', async () =>{
  render(
  <MemoryRouter initialEntries={['/registrovanje']}>
    <App />
  </MemoryRouter>);

  const ime = screen.getByLabelText(/^Ime:$/i)
  const prezime = screen.getByLabelText(/^Prezime:$/i)
  const email = screen.getByLabelText(/^Email:$/i);
  const sifra = screen.getByLabelText(/^Šifra:$/i);
  const potvrdasifre = screen.getByLabelText(/^Potvrdite vašu šifru:$/i);

  userEvent.type(ime, 'marko');
  userEvent.type(prezime, 'markovic')
  userEvent.type(email, 'marko@example.com')
  userEvent.type(sifra, 'Test12345')
  userEvent.type(potvrdasifre, 'Test12346')
  const submitButton=screen.getByRole('button',{
    name:/^Potvrdite vaše podatke$/i
  })
  userEvent.click(submitButton)
   const registrationMessage=screen.getByText(/^Šifre se ne poklapaju$/i);
   expect(registrationMessage).toBeInTheDocument()
   expect(screen.queryByText(/^Uspesna validacija$/i)).not.toBeInTheDocument()
})

test('removes success message after failed validation', async()=>{
  render(
  <MemoryRouter initialEntries={['/registrovanje']}>
    <App />
  </MemoryRouter>);

  const ime = screen.getByLabelText(/^Ime:$/i)
  const prezime = screen.getByLabelText(/^Prezime:$/i)
  const email = screen.getByLabelText(/^Email:$/i);
  const sifra = screen.getByLabelText(/^Šifra:$/i);
  const potvrdasifre = screen.getByLabelText(/^Potvrdite vašu šifru:$/i);

  userEvent.type(ime, 'marko');
  userEvent.type(prezime, 'markovic')
  userEvent.type(email, 'marko@example.com')
  userEvent.type(sifra, 'Test12345')
  userEvent.type(potvrdasifre, 'Test12345')
  const submitButton=screen.getByRole('button',{
    name:/^Potvrdite vaše podatke$/i
  })
  userEvent.click(submitButton)
   const registrationMessage=screen.getByText(/^Uspesna validacija$/i);
  expect(registrationMessage).toBeInTheDocument()

  userEvent.type(potvrdasifre, '6')
   
  userEvent.click(submitButton)

   expect(screen.queryByText(/^Šifre se ne poklapaju$/i)).toBeInTheDocument()
   expect(screen.queryByText(/^Uspesna validacija$/i)).not.toBeInTheDocument()
})