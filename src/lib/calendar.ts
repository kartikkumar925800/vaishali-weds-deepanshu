export interface CalendarPayload {
  startIso: string;
  endIso: string;
  summary: string;
  location: string;
  description: string;
}

function toUtcCompact(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function buildGoogleCalendarUrl(event: CalendarPayload): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.summary,
    dates: `${toUtcCompact(event.startIso)}/${toUtcCompact(event.endIso)}`,
    location: event.location,
    details: event.description,
    ctz: 'Asia/Kolkata',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
