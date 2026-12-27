import { render, screen } from '@testing-library/react';
import { LazyMotion, domAnimation } from 'framer-motion';
import { describe, expect, it } from 'vitest';
import { EventsTimeline } from './EventsTimeline';

describe('EventsTimeline', () => {
  it('displays only the official bride-side wedding card events', () => {
    render(
      <LazyMotion features={domAnimation}>
        <EventsTimeline language="en" />
      </LazyMotion>
    );

    expect(screen.getByText('Haldi')).toBeInTheDocument();
    expect(screen.getByText(/Mint Green Style/i)).toBeInTheDocument();
    expect(screen.getByText('Ring Ceremony')).toBeInTheDocument();
    expect(screen.getByText('Chaak')).toBeInTheDocument();
    expect(screen.getByText('Reception of Barat')).toBeInTheDocument();
    expect(screen.getByText('Dinner')).toBeInTheDocument();
    expect(screen.getByText('Vidai')).toBeInTheDocument();
    expect(screen.getByText(/Taaron Ki Chhaon Mein/i)).toBeInTheDocument();

    expect(screen.queryByText(/Mehendi/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Sangeet/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Bhaat/i)).not.toBeInTheDocument();
  });
});
