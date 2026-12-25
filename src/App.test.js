import { render, screen } from '@testing-library/react';
import {MemoryRouter} from 'react-router'
import App from './App';
import './Index.scss'



test('renders search input', () => {
  render(<MemoryRouter><App /></MemoryRouter>);
  const searchElement = screen.getByRole('searchbox');
  expect(searchElement).toBeInTheDocument();
});
