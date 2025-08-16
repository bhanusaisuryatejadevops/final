import { render, screen } from '@testing-library/react';
import App from './App';

test('renders monitoring dashboard title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Monitoring Dashboard/i);
  expect(titleElement).toBeInTheDocument();
});