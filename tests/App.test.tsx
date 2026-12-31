import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from '../App';

vi.mock('../components/ui/SplashScreen', () => ({
  default: () => <div>Portfolio loading</div>,
}));

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />);

    expect(screen.getByText('Portfolio loading')).toBeInTheDocument();
  });
});
