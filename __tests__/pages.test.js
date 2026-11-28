import { render, screen } from '@testing-library/react';
import Home from '../app/page';
import About from '../app/about/page';
import Services from '../app/services/page';
import Contact from '../app/contact/page';

test('home renders hero, services and contact', () => {
  render(<Home />);
  expect(screen.getByRole('heading', { level: 1, name: 'SUNWOO TEK' })).toBeInTheDocument();
  expect(screen.getByText('Our Services')).toBeInTheDocument();
  expect(screen.getByText('MRO Providers & After Market Support')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'jaylee@sunwootek.com' })).toHaveAttribute(
    'href',
    'mailto:jaylee@sunwootek.com'
  );
});

test('about page', () => {
  render(<About />);
  expect(screen.getByText('About Our Business')).toBeInTheDocument();
  expect(screen.getByText(/Since 2000/)).toBeInTheDocument();
});

test('services page lists three services', () => {
  render(<Services />);
  expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(3);
});

test('contact page shows offices and phone', () => {
  render(<Contact />);
  expect(screen.getByText(/HK Office/)).toBeInTheDocument();
  expect(screen.getByText(/CN Office/)).toBeInTheDocument();
  expect(screen.getByText('+86-185-1634-0330')).toBeInTheDocument();
});
