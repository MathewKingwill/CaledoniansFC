"use client";

import { useState } from "react";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";

type Match = {
  date: string;
  home: string;
  away: string;
  homeScore: number;
  awayScore: number;
  time: string;
  field: string;
};

const matches2526: Match[] = [
  { date: "Sunday, September 7, 2025", home: "Lokomotiv Zilker", away: "Caledonians", homeScore: 0, awayScore: 3, time: "12:00 pm", field: "OCSC 6" },
  { date: "Sunday, September 14, 2025", home: "Caledonians", away: "VTX United FC", homeScore: 3, awayScore: 3, time: "4:00 pm", field: "OCSC 6" },
  { date: "Sunday, September 21, 2025", home: "TBD FC", away: "Caledonians", homeScore: 4, awayScore: 1, time: "10:00 am", field: "OCSC 6" },
  { date: "Sunday, September 28, 2025", home: "Caledonians", away: "ATX United - Red", homeScore: 3, awayScore: 2, time: "2:00 pm", field: "OCSC 3" },
  { date: "Sunday, October 19, 2025", home: "Caledonians", away: "ATX United - White", homeScore: 2, awayScore: 0, time: "12:00 pm", field: "OCSC 3" },
  { date: "Sunday, November 2, 2025", home: "Austin Thunder", away: "Caledonians", homeScore: 3, awayScore: 3, time: "3:30 pm", field: "OCSC 6" },
  { date: "Sunday, November 9, 2025", home: "Caledonians", away: "ATX United - Gold", homeScore: 2, awayScore: 0, time: "9:55 am", field: "OCSC 9" },
  { date: "Sunday, December 7, 2025", home: "Merit FC", away: "Caledonians", homeScore: 0, awayScore: 3, time: "11:50 am", field: "OCSC 6" },
  { date: "Sunday, February 1, 2026", home: "Austin Athletic Club", away: "Caledonians", homeScore: 0, awayScore: 4, time: "4:00 pm", field: "OCSC 3" },
  { date: "Sunday, February 22, 2026", home: "Caledonians", away: "VTX United FC", homeScore: 2, awayScore: 1, time: "10:00 am", field: "OCSC 2" },
  { date: "Sunday, March 1, 2026", home: "ATX United - Red", away: "Caledonians", homeScore: 3, awayScore: 1, time: "8:00 am", field: "OCSC 1" },
  { date: "Sunday, March 22, 2026", home: "Caledonians", away: "Lokomotiv Zilker", homeScore: 0, awayScore: 0, time: "8:00 am", field: "OCSC 1" },
  { date: "Sunday, April 19, 2026", home: "ATX United - White", away: "Caledonians", homeScore: 2, awayScore: 4, time: "10:00 am", field: "OCSC 6" },
  { date: "Sunday, April 26, 2026", home: "Austin Athletic Club", away: "Caledonians", homeScore: 0, awayScore: 5, time: "12:00 pm", field: "OCSC 6" },
  { date: "Sunday, May 3, 2026", home: "ATX United - Gold", away: "Caledonians", homeScore: 2, awayScore: 4, time: "2:00 pm", field: "OCSC 6" },
  { date: "Sunday, May 17, 2026", home: "Caledonians", away: "TBD FC", homeScore: 3, awayScore: 5, time: "8:00 am", field: "OCSC 5" },
  { date: "Sunday, May 24, 2026", home: "Austin Thunder", away: "Caledonians", homeScore: 3, awayScore: 0, time: "10:00 am", field: "OCSC 3" },
  { date: "Sunday, June 7, 2026", home: "Caledonians", away: "Merit FC", homeScore: 3, awayScore: 0, time: "7:00 am", field: "OCSC 9" },
];

const fixtureSeasons = ["2026/27", "2025/26"];

export default function FixturesPage() {
  const [season, setSeason] = useState("2025/26");

  function changeSeason(nextSeason: string) {
    setSeason(nextSeason);
  }

  return (
    <main className="teamPage" id="top">
      <SiteNav />

      <section className="teamHero fixturesHero">
        <div className="teamHeroShade" />
        <div className="teamHeroContent">
          <p className="eyebrow">Caledonians FC · AMSA</p>
          <h1>Fixtures.</h1>
          <p>Matches, kick-off times and results across every season.</p>
        </div>
      </section>

      <section className="standingsSection section">
        <div className="standingsHeader">
          <div>
            <p className="kicker">AMSA Premier Division</p>
            <h2>{season} fixtures.</h2>
          </div>
          <label className="seasonSelect">
            <span>Select season</span>
            <select value={season} onChange={(event) => changeSeason(event.target.value)}>
              {fixtureSeasons.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>

        {season === "2025/26" ? (
          <div className="fixtureList">
            {matches2526.map((match) => (
              <article className="fixtureRow" key={`${match.date}-${match.home}`}>
                <div className="fixtureDate">
                  <strong>{match.date}</strong>
                  <span>Finished · Premier Division</span>
                </div>
                <div className="fixtureTeams">
                  <div className={match.home === "Caledonians" ? "clubTeam" : ""}>
                    <span>{match.home}</span><strong>{match.homeScore}</strong>
                  </div>
                  <div className={match.away === "Caledonians" ? "clubTeam" : ""}>
                    <span>{match.away}</span><strong>{match.awayScore}</strong>
                  </div>
                </div>
                <div className="fixtureVenue">
                  <strong>{match.time}</strong>
                  <span>{match.field}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="archiveNotice">
            <p className="kicker">
              {season === "2026/27" ? "New season" : "Historical season"}
            </p>
            <h3>{season} fixtures</h3>
            <p>
              {season === "2026/27"
                ? "The schedule will appear here when AMSA publishes the new season's fixtures."
                : `The ${season} fixture archive is available on the official AMSA website.`}
            </p>
            <a href="https://austinmenssoccer.com/schedules/" target="_blank" rel="noreferrer">
              Visit the official AMSA schedule <span className="arrowIcon" aria-hidden="true" />
            </a>
          </div>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
