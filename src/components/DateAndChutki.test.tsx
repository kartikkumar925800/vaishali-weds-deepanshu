import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LazyMotion, domAnimation } from 'framer-motion';
import { describe, expect, it, vi } from 'vitest';
import { ScratchReveal } from './ScratchReveal';
import { ChutkiCard } from './ChutkiCard';
import { FamilyFooter } from './FamilyFooter';

vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

describe('Date reveal and Chutki card', () => {
  it('reveals the wedding date through royal arch doors with simple Reveal copy', async () => {
    const user = userEvent.setup();
    render(
      <LazyMotion features={domAnimation}>
        <ScratchReveal language="en" />
      </LazyMotion>
    );

    expect(screen.queryByText(/scratch/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/unveil/i)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /reveal the date/i }));
    expect(screen.getByText('18')).toBeInTheDocument();
    expect(screen.getByText('January')).toBeInTheDocument();
    expect(screen.getByText('2027')).toBeInTheDocument();
    expect(screen.getByText(/we await your gracious presence/i)).toBeInTheDocument();
  });

  it('displays Chutki greeting as Woof Woof! and Hindi spelling as छुटकी', () => {
    const { rerender } = render(
      <LazyMotion features={domAnimation}>
        <ChutkiCard language="en" />
      </LazyMotion>
    );

    expect(screen.getByText('Woof Woof!')).toBeInTheDocument();
    expect(screen.getByText('Chutki')).toBeInTheDocument();

    rerender(
      <LazyMotion features={domAnimation}>
        <ChutkiCard language="hi" />
      </LazyMotion>
    );
    expect(screen.getByText('छुटकी')).toBeInTheDocument();
    expect(screen.queryByText('चुटकी')).not.toBeInTheDocument();
  });

  it('shows only Mrs. Pooja & Mr. Mahesh Sharma in footer without RSVP names or home address and wires Replay Opening', async () => {
    const user = userEvent.setup();
    const onReplay = vi.fn();
    render(
      <LazyMotion features={domAnimation}>
        <FamilyFooter language="en" onReplayOpening={onReplay} />
      </LazyMotion>
    );

    expect(screen.getByText('With Best Compliments From')).toBeInTheDocument();
    expect(screen.getByText('Mrs. Pooja & Mr. Mahesh Sharma')).toBeInTheDocument();
    expect(screen.queryByText(/R\.S\.V\.P\./i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Residence/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Pal Gali|Mukesh Nagar|Shahdara|110032/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/WhatsApp/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/99112/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Jagannath/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Krishna, Kartik/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Kashish, Sumit/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Relatives & Friends/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /replay opening/i }));
    expect(onReplay).toHaveBeenCalledTimes(1);
  });
});
