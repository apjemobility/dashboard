import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders FundView title', () => {
  render(<App />);
  const linkElement = screen.getByText(/FundView/i);
  expect(linkElement).toBeInTheDocument();
});
