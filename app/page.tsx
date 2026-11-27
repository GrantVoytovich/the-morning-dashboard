import { Header } from "./components/Header";
import { TasksCard } from "./components/TasksCard";
import { WorkoutCard } from "./components/WorkoutCard";
import { CalendarCard } from "./components/CalendarCard";
import { QuoteCard } from "./components/QuoteCard";
import { OnThisDayCard } from "./components/OnThisDayCard";
import { StravaCard } from "./components/StravaCard";
import { InboxCard } from "./components/InboxCard";
import { GithubIcon } from "./components/icons";
import { tasks } from "./lib/sample-data";

const REPO = "https://github.com/GrantVoytovich/the-morning-dashboard";

export default function Home() {
  const openTasks = tasks.filter((t) => !t.done).length;

  // Stagger the entrance animations a touch.
  const d = (i: number) => ({ animationDelay: `${i * 70}ms` });

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
      <Header taskCount={openTasks} />

      <main className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Primary column */}
        <div className="flex flex-col gap-5 lg:col-span-7">
          <TasksCard style={d(0)} />
          <WorkoutCard style={d(1)} />
          <CalendarCard style={d(2)} />
        </div>

        {/* Right rail */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <QuoteCard style={d(1)} />
          <OnThisDayCard style={d(2)} />
          <StravaCard style={d(3)} />
          <InboxCard style={d(4)} />
        </div>
      </main>

      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-12 border-t border-line pt-6 sm:mt-16">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px]">
          <span className="flex items-center gap-1.5 text-dim">
            <span className="live-dot" />
            Live — Weather, Quote, On&nbsp;This&nbsp;Day
          </span>
          <span className="flex items-center gap-1.5 text-faint">
            <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
            Sample — Tasks, Training, Schedule, Strava, Inbox
          </span>
        </div>

        <div className="flex items-center gap-4 text-[12px] text-faint">
          <span>Built by Grant Voytovich</span>
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-dim transition-colors hover:text-ink"
          >
            <GithubIcon width={15} height={15} />
            Source
          </a>
        </div>
      </div>

      <p className="mt-4 max-w-2xl text-[11px] leading-relaxed text-faint">
        A personal hub demo. Sample cards show the UI and data shapes; swap the
        files in <code className="text-dim">app/lib/sample-data.ts</code> for the
        Google Tasks, Calendar, Gmail and Strava APIs to go fully live. No keys
        required to run — the live widgets use free, public endpoints.
      </p>
    </footer>
  );
}
