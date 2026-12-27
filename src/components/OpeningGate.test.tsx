import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LazyMotion, domAnimation } from 'framer-motion';
import { describe, expect, it, vi } from 'vitest';
import { OpeningGate } from './OpeningGate';

describe('OpeningGate', () => {
  it('greets the invited family by name and triggers onOpen when clicked', async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();
    const onToggleLanguage = vi.fn();

    render(
      <LazyMotion features={domAnimation}>
        <OpeningGate
          guestName="Mama Ji & Family"
          language="en"
          onToggleLanguage={onToggleLanguage}
          onOpen={onOpen}
        />
      </LazyMotion>
    );

    expect(screen.getByText('Mama Ji & Family')).toBeInTheDocument();
    expect(screen.getByText('English')).toBeInTheDocument();
    expect(screen.getByText('हिंदी')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /open invitation/i }));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it('falls back to a warm family greeting when no guest parameter is present', () => {
    render(
      <LazyMotion features={domAnimation}>
        <OpeningGate
          guestName={null}
          language="en"
          onToggleLanguage={() => {}}
          onOpen={() => {}}
        />
      </LazyMotion>
    );

    expect(screen.getByText('Dear Family & Friends')).toBeInTheDocument();
  });

  it('switches copy cleanly to Hindi when language is hi', () => {
    render(
      <LazyMotion features={domAnimation}>
        <OpeningGate
          guestName="शर्मा परिवार"
          language="hi"
          onToggleLanguage={() => {}}
          onOpen={() => {}}
        />
      </LazyMotion>
    );

    expect(screen.getByText('सादर नमस्ते')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /निमंत्रण खोलें/i })).toBeInTheDocument();
  });
});
