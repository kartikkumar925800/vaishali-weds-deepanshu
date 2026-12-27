import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LazyMotion, domAnimation } from 'framer-motion';
import { describe, expect, it, vi } from 'vitest';
import { VenueSection } from './VenueSection';

describe('VenueSection', () => {
  it('wires the exact decoded Google Maps URL and Ivy Country landmark', () => {
    render(
      <LazyMotion features={domAnimation}>
        <VenueSection language="en" />
      </LazyMotion>
    );

    const directions = screen.getByRole('link', { name: /open in google maps/i });
    expect(directions).toHaveAttribute('href', 'https://maps.app.goo.gl/yTAqq3sf8WSuriW49');
    expect(screen.getByText(/Ivy Country/i)).toBeInTheDocument();
    expect(screen.queryByText(/99909/)).not.toBeInTheDocument();
    expect(screen.queryByText(/99112/)).not.toBeInTheDocument();
  });

  it('shows a confirmation toast after copying the venue address', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    render(
      <LazyMotion features={domAnimation}>
        <VenueSection language="en" />
      </LazyMotion>
    );

    await user.click(screen.getByRole('button', { name: /copy address/i }));
    expect(writeText).toHaveBeenCalledWith(
      'Wedding Crown Banquet, Sector-74, Near Ivy Country, Noida, U.P.'
    );
    expect(await screen.findByText(/venue address copied/i)).toBeInTheDocument();
  });
});
