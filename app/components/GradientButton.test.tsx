// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Button from './GradientButton';

describe('GradientButton', () => {
  it('is disabled while loading, even when disabled={false} is passed', () => {
    render(<Button isLoading disabled={false}>Send</Button>);
    const button = screen.getByRole('button', { name: 'Send' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
  });

  it('respects disabled when not loading', () => {
    render(<Button disabled>Send</Button>);
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
  });

  it('is enabled by default', () => {
    render(<Button>Send</Button>);
    const button = screen.getByRole('button', { name: 'Send' });
    expect(button).toBeEnabled();
    expect(button).not.toHaveAttribute('aria-busy');
  });
});
