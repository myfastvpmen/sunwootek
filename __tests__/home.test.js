import { render, screen } from '@testing-library/react';
import KoPage from '../app/page';
import EnPage from '../app/en/page';

jest.mock('next/link', () => ({ __esModule: true, default: (props) => <a {...props} /> }));

test('Korean home page', () => {
  render(<KoPage />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('한국 항공산업과세계를 잇습니다.');
  expect(screen.getByRole('link', { name: 'EN' })).toHaveAttribute('href', '/en');
  expect(screen.getAllByRole('article')).toHaveLength(4);
  expect(screen.getByRole('link', { name: 'leejungwoo@sunwootek.com' })).toHaveAttribute('href', 'mailto:leejungwoo@sunwootek.com');
  expect(screen.getByText(/Greatmany Center/)).toBeInTheDocument();
});

test('English home page', () => {
  const { container } = render(<EnPage />);
  expect(container.firstChild).toHaveAttribute('lang', 'en');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Connecting Koreato global aviation.');
  expect(screen.getByRole('link', { name: '한국어' })).toHaveAttribute('href', '/');
  expect(screen.getByText('+86-185-1634-0330')).toBeInTheDocument();
});
