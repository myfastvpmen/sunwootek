import { render, screen } from '@testing-library/react';
import KoPage from '../app/page';
import EnPage from '../app/en/page';

jest.mock('next/link', () => ({ __esModule: true, default: (props) => <a {...props} /> }));

test('Korean home page', () => {
  render(<KoPage />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('한국 항공산업과세계를 잇습니다.');
  expect(screen.getByRole('link', { name: 'EN' })).toHaveAttribute('href', '/en');
  expect(screen.getAllByRole('article')).toHaveLength(4);
  expect(screen.getByRole('link', { name: 'leejungwoo@sunwootek.com' }).getAttribute('href')).toMatch(/^mailto:leejungwoo@sunwootek\.com\?subject=/);
  expect(screen.getByText('해외 항공 공급사')).toBeInTheDocument();
  expect(screen.getByText(/Greatmany Center/)).toBeInTheDocument();
  expect(screen.getAllByText('경기도 고양시 일산동구 경의로 25-37 201동 937호').length).toBeGreaterThan(0);
});

test('English home page', () => {
  const { container } = render(<EnPage />);
  expect(container.firstChild).toHaveAttribute('lang', 'en');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Connecting Koreato global aviation.');
  expect(screen.getByRole('link', { name: '한국어' })).toHaveAttribute('href', '/');
  expect(screen.queryByText(/\+86/)).not.toBeInTheDocument();
  expect(screen.getByText('Global aerospace suppliers')).toBeInTheDocument();
});
