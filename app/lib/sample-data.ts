/**
 * Sample data for the dashboard.
 *
 * Everything in this file is deliberately static demo content so the project
 * runs with zero credentials. In a production build these shapes would be
 * populated from the Google Tasks, Google Calendar, Strava and Gmail APIs.
 * Each card is labelled "Sample" in the UI to keep that honest.
 */

export type Task = {
  id: string;
  title: string;
  context: string;
  priority: "high" | "med" | "low";
  done: boolean;
};

export const tasks: Task[] = [
  {
    id: "t1",
    title: "Ship the real-time analytics dashboard",
    context: "Side project",
    priority: "high",
    done: false,
  },
  {
    id: "t2",
    title: "Review PR: migrate API routes to edge runtime",
    context: "Code review",
    priority: "high",
    done: false,
  },
  {
    id: "t3",
    title: "Draft recruiter follow-up emails",
    context: "Job search",
    priority: "med",
    done: false,
  },
  {
    id: "t4",
    title: "Refactor data-ingest service to async",
    context: "Deep work",
    priority: "med",
    done: true,
  },
  {
    id: "t5",
    title: "Book dentist appointment",
    context: "Personal",
    priority: "low",
    done: false,
  },
];

export type WorkoutBlock = { name: string; detail: string };

export type Workout = {
  title: string;
  focus: string;
  duration: string;
  intensity: "Recovery" | "Moderate" | "Hard";
  load: number; // 0–100, how demanding vs. recent training
  blocks: WorkoutBlock[];
  rationale: string;
};

export const workout: Workout = {
  title: "Tempo intervals",
  focus: "Threshold · Zone 4",
  duration: "48 min",
  intensity: "Hard",
  load: 72,
  blocks: [
    { name: "Warm-up", detail: "12 min easy, build to Z2" },
    { name: "Main set", detail: "5 × 4 min @ threshold / 90s float" },
    { name: "Cool-down", detail: "8 min easy spin" },
  ],
  rationale:
    "You logged two easy days and recovery is trending up — a good window to push threshold before the weekend long run.",
};

export type CalendarEvent = {
  id: string;
  start: string; // "HH:MM" 24h
  end: string;
  title: string;
  kind: "meeting" | "focus" | "personal";
  location?: string;
};

export const events: CalendarEvent[] = [
  {
    id: "e1",
    start: "09:00",
    end: "09:30",
    title: "Standup — Platform team",
    kind: "meeting",
    location: "Google Meet",
  },
  {
    id: "e2",
    start: "10:00",
    end: "12:00",
    title: "Deep work — model evaluation",
    kind: "focus",
  },
  {
    id: "e3",
    start: "13:30",
    end: "14:00",
    title: "1:1 with mentor",
    kind: "meeting",
    location: "Zoom",
  },
  {
    id: "e4",
    start: "17:30",
    end: "18:30",
    title: "Tempo run",
    kind: "personal",
    location: "Riverside loop",
  },
];

export type StravaData = {
  lastActivity: {
    title: string;
    type: string;
    distance: string;
    pace: string;
    time: string;
    when: string;
  };
  week: {
    distance: string;
    activities: number;
    time: string;
    elevation: string;
  };
  trendPct: number; // week over week volume change
};

export const strava: StravaData = {
  lastActivity: {
    title: "Morning easy run",
    type: "Run",
    distance: "6.4 mi",
    pace: "8:12 /mi",
    time: "52:34",
    when: "Yesterday",
  },
  week: {
    distance: "27.1 mi",
    activities: 4,
    time: "3h 48m",
    elevation: "1,240 ft",
  },
  trendPct: 12,
};

export type Email = {
  id: string;
  sender: string;
  subject: string;
  preview: string;
  time: string;
  unread: boolean;
  label?: string;
};

export const inbox: Email[] = [
  {
    id: "m1",
    sender: "Lena Ortiz",
    subject: "Re: Onsite loop — scheduling",
    preview: "Great talking today. We'd love to move you to the final round…",
    time: "7:41 AM",
    unread: true,
    label: "Recruiting",
  },
  {
    id: "m2",
    sender: "GitHub",
    subject: "[the-morning-dashboard] CI passed on main",
    preview: "All checks have passed for commit a1f9c2e. Deploy preview ready.",
    time: "7:15 AM",
    unread: true,
    label: "Dev",
  },
  {
    id: "m3",
    sender: "Strava",
    subject: "Your weekly training summary",
    preview: "You ran 27.1 miles this week — 12% more than last week. Nice work.",
    time: "6:02 AM",
    unread: false,
    label: "Fitness",
  },
  {
    id: "m4",
    sender: "Ramp",
    subject: "Your November statement is ready",
    preview: "Here's a summary of this month's activity across your cards.",
    time: "Yesterday",
    unread: false,
  },
];
