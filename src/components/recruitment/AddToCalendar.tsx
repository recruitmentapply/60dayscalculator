// Calendar reminder for a recruitment's last date: a Google Calendar link and a downloadable .ics file.
// Built at export time from recruitments.ts, so it needs no JavaScript and stays right if a date moves.
import { RECRUITMENTS, formatDate, formatTime } from '@/lib/recruitments';

// IST date + time -> UTC stamp in the yyyymmddThhmmssZ form both formats use.
function utcStamp(isoDate: string, hhmm: string) {
  const ms = Date.parse(`${isoDate}T${hhmm}:00+05:30`);
  return new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

export default function AddToCalendar({
  recruitmentId,
  label,
  remindOn,
  remindAt = '21:00',
}: {
  recruitmentId: string;
  /** Short name used in the event title, e.g. "UCO Bank CRO". */
  label: string;
  /** Day of the reminder (IST). Usually the day before the last date. */
  remindOn: string;
  /** Time of the reminder (IST), 24-hour. */
  remindAt?: string;
}) {
  const r = RECRUITMENTS.find((x) => x.id === recruitmentId);
  if (!r) return null;
  const closes = `${formatDate(r.end)}${r.endTime ? `, ${formatTime(r.endTime)} IST` : ''}`;
  const title = `${label}: finish and pay (closes ${closes})`;
  const details = `Last date ${closes}. Official form: ${r.applyUrl ?? r.sourcePage}. Notice: ${r.noticeUrl}`;
  const start = utcStamp(remindOn, remindAt);
  const [h, m] = remindAt.split(':').map(Number);
  const endAt = `${String(h + (m + 30 >= 60 ? 1 : 0)).padStart(2, '0')}:${String((m + 30) % 60).padStart(2, '0')}`;
  const end = utcStamp(remindOn, endAt);

  const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${end}&details=${encodeURIComponent(details)}`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//recruitmentlastdatetoapply//reminder//EN',
    'BEGIN:VEVENT',
    `UID:${recruitmentId}-${remindOn}@recruitmentlastdatetoapply.github.io`,
    `DTSTAMP:${utcStamp(r.checkedOn, '00:00')}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${title.replace(/[,;]/g, (c) => `\\${c}`)}`,
    `DESCRIPTION:${details.replace(/[,;]/g, (c) => `\\${c}`)}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT0M',
    'ACTION:DISPLAY',
    `DESCRIPTION:${label} closes ${closes.replace(/,/g, '\\,')}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const icsHref = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;

  return (
    <p data-shared="tool" className="text-sm">
      <span className="text-gray-300">
        Remind me on {formatDate(remindOn)}, {formatTime(remindAt)}:
      </span>{' '}
      <a href={google} target="_blank" rel="noopener noreferrer" className="underline text-white">
        Google Calendar
      </a>{' '}
      ·{' '}
      <a href={icsHref} download={`${recruitmentId}-reminder.ics`} className="underline text-white">
        Apple / Outlook (.ics)
      </a>
    </p>
  );
}
