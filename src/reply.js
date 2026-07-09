export function ariiReply(t) {
  const s = t.toLowerCase();

  if (/overdue|compliance|nudge|reschedul|reassign|marcus|fire/.test(s) && !/rent/.test(s)) {
    if (/nudge|reschedul|reassign/.test(s)) {
      return {
        text: "Done — I've nudged Marcus and flagged it as priority. I'll let you know if he hasn't confirmed by tomorrow morning.",
        widget: null,
        chips: ["How's rent collection?", 'How is Cedar Row doing?'],
      };
    }
    return {
      text: "Cedar Row's fire-safety compliance inspection is 6 days overdue, assigned to Marcus R. It's the only overdue item in your portfolio. Want me to nudge him or reschedule?",
      widget: 'task',
      data: { title: 'Fire compliance inspection', prop: 'Cedar Row · Denver', due: 'Due Jul 2' },
      chips: ['Nudge Marcus', 'Reschedule to next week', 'Reassign to a vendor'],
    };
  }

  if (/rent|collection|delinqu|outstanding|behind|remind/.test(s)) {
    if (/remind|send/.test(s)) {
      return {
        text: 'Reminders sent to all 3 delinquent tenants at Cedar Row. Two have card autopay on file, so I\'ll retry those tonight.',
        widget: null,
        chips: ['How is Cedar Row doing?', 'Any overdue tasks?'],
      };
    }
    return {
      text: "You've collected 91% of July rent — $54,600 of $59,900. Three units at Cedar Row are behind, totaling $5,300.",
      widget: 'rent',
      data: { pct: 91, width: '91%', amt: '$54,600 of $59,900', out: '$5,300 outstanding' },
      chips: ['Send reminders', 'How is Cedar Row doing?'],
    };
  }

  if (/cedar/.test(s)) {
    return {
      text: "Cedar Row is your one point of tension — health score 74, the lowest in the portfolio. It's weighed down by the overdue compliance task, 3 vacancies, and slow rent. Everything else is healthy.",
      widget: 'health',
      data: { name: 'Cedar Row', city: 'Denver · 24 units', score: 74 },
      chips: ['Any overdue tasks?', "How's rent collection?"],
    };
  }

  if (/maple/.test(s)) {
    return {
      text: 'Maple Court is in great shape — health 92, 11 of 12 units occupied, rent fully collected this month.',
      widget: 'health',
      data: { name: 'Maple Court', city: 'Austin · 12 units', score: 92 },
      chips: ['How is Cedar Row doing?'],
    };
  }

  if (/harbor/.test(s)) {
    return {
      text: 'Harbor Lofts is fully occupied with a health score of 88. One HVAC service is scheduled for Jul 14.',
      widget: 'health',
      data: { name: 'Harbor Lofts', city: 'Portland · 8 units', score: 88 },
      chips: ['How is Cedar Row doing?'],
    };
  }

  if (/portfolio|value|income|worth|net|how.*doing|summary|overview/.test(s)) {
    return {
      text: 'Your portfolio is valued at $8.4M, generating $41.2k net per month at 91% occupancy across 44 units. One property — Cedar Row — needs attention.',
      widget: null,
      chips: ['How is Cedar Row doing?', 'Any overdue tasks?', "How's rent collection?"],
    };
  }

  return {
    text: "I'm watching your whole portfolio. Right now the thing worth your attention is Cedar Row. Here's where rent stands this month:",
    widget: 'rent',
    data: { pct: 91, width: '91%', amt: '$54,600 of $59,900', out: '$5,300 outstanding' },
    chips: ['Any overdue tasks?', 'How is Cedar Row doing?'],
  };
}
