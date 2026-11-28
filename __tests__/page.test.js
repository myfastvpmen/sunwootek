import { render, screen } from '@testing-library/react';
import Home from '../app/page';

test('renders site name and construction notice', () => {
  render(<Home />);
  expect(screen.getByText('SUNWOOTEK website')).toBeInTheDocument();
  expect(screen.getByText(/under construction/i)).toBeInTheDocument();
});
