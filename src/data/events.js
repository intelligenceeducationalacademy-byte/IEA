import data from '../content/events.json';

export const events = data.events;

// Result events open the result page; everything else opens the event page.
export const eventPath = (event) =>
  event.category === 'result' ? `/events/results/${event.id}` : `/events/${event.id}`;

// "July 2026" style label if set, else a formatted ISO date.
export const eventDateLabel = (event) => {
  if (event.dateLabel) return event.dateLabel;
  const d = new Date(`${event.date}T00:00:00Z`);
  return Number.isNaN(d.getTime())
    ? event.date || ''
    : d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
};
