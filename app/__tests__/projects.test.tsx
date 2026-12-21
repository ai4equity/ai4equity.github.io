import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import ProjectsPage from '../projects/page';

describe('Grants page', () => {
  it('includes the five funded projects and lab launch support in the total', () => {
    render(<ProjectsPage />);

    const header = screen
      .getByRole('heading', { name: 'Grants' })
      .closest('header');
    expect(header).toHaveTextContent('$6,432,270 in total funding raised');
    expect(screen.getByText(/Director role\./)).toHaveTextContent(
      'Total award $9,950.',
    );
  });

  it('keeps investigator roles on the individual project cards', () => {
    render(<ProjectsPage />);

    expect(
      screen.getByText(/in total funding raised/).closest('header'),
    ).not.toHaveTextContent(/\bPI\b/);
    expect(screen.getAllByText(/^PI role\./)).toHaveLength(4);
    expect(screen.getByText(/^Co-PI role/)).toHaveTextContent(
      'U.S. Environmental Protection Agency',
    );
  });
});
