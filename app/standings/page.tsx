"use client";

import { useState } from "react";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";

type Standing = {
  pos: number; team: string; gp: number; w: number; d: number; l: number;
  gf: number; ga: number; gd: string; pts: number;
};

const standingsBySeason: Record<string, Standing[]> = {
  "2026/27": [],
  "2025/26": [
    { pos: 1, team: "ATX United - Red", gp: 18, w: 14, d: 0, l: 4, gf: 53, ga: 26, gd: "+27", pts: 42 },
    { pos: 2, team: "TBD FC", gp: 18, w: 12, d: 2, l: 4, gf: 47, ga: 24, gd: "+23", pts: 38 },
    { pos: 3, team: "Caledonians", gp: 18, w: 11, d: 3, l: 4, gf: 46, ga: 28, gd: "+18", pts: 36 },
    { pos: 4, team: "Austin Thunder", gp: 17, w: 9, d: 3, l: 5, gf: 37, ga: 23, gd: "+14", pts: 30 },
    { pos: 5, team: "Lokomotiv Zilker", gp: 18, w: 8, d: 6, l: 4, gf: 41, ga: 35, gd: "+6", pts: 30 },
    { pos: 6, team: "Austin Athletic Club", gp: 18, w: 6, d: 1, l: 11, gf: 26, ga: 35, gd: "-9", pts: 19 },
    { pos: 7, team: "ATX United - White", gp: 18, w: 5, d: 3, l: 10, gf: 26, ga: 37, gd: "-11", pts: 18 },
    { pos: 8, team: "ATX United - Gold", gp: 17, w: 4, d: 5, l: 8, gf: 27, ga: 36, gd: "-9", pts: 17 },
    { pos: 9, team: "VTX United FC", gp: 18, w: 5, d: 2, l: 11, gf: 27, ga: 40, gd: "-13", pts: 17 },
    { pos: 10, team: "Merit FC", gp: 18, w: 2, d: 1, l: 15, gf: 19, ga: 65, gd: "-46", pts: 7 },
  ],
  "2024/25": [
    { pos: 1, team: "ATX United - Gold", gp: 18, w: 15, d: 0, l: 3, gf: 52, ga: 25, gd: "+27", pts: 45 },
    { pos: 2, team: "Austin Thunder", gp: 18, w: 12, d: 1, l: 5, gf: 47, ga: 30, gd: "+17", pts: 37 },
    { pos: 3, team: "TBD FC", gp: 18, w: 12, d: 0, l: 6, gf: 68, ga: 37, gd: "+31", pts: 36 },
    { pos: 4, team: "Austin Athletic Club", gp: 18, w: 11, d: 3, l: 4, gf: 52, ga: 28, gd: "+24", pts: 36 },
    { pos: 5, team: "Caledonians", gp: 18, w: 10, d: 3, l: 5, gf: 45, ga: 33, gd: "+12", pts: 33 },
    { pos: 6, team: "ATX United - Red", gp: 18, w: 8, d: 4, l: 6, gf: 41, ga: 28, gd: "+13", pts: 28 },
    { pos: 7, team: "Lokomotiv Zilker", gp: 18, w: 5, d: 3, l: 10, gf: 22, ga: 40, gd: "-18", pts: 18 },
    { pos: 8, team: "Merit FC", gp: 18, w: 4, d: 0, l: 14, gf: 38, ga: 66, gd: "-28", pts: 12 },
    { pos: 9, team: "ATX United - Black", gp: 18, w: 3, d: 2, l: 13, gf: 32, ga: 53, gd: "-21", pts: 11 },
    { pos: 10, team: "Grackle City FC Prem", gp: 18, w: 2, d: 0, l: 16, gf: 15, ga: 72, gd: "-57", pts: 6 },
  ],
  "2023/24": [
    { pos: 1, team: "Austin Thunder", gp: 16, w: 12, d: 2, l: 2, gf: 49, ga: 15, gd: "+34", pts: 38 },
    { pos: 2, team: "ATX United - Red", gp: 16, w: 11, d: 4, l: 1, gf: 46, ga: 16, gd: "+30", pts: 37 },
    { pos: 3, team: "Caledonians", gp: 16, w: 9, d: 0, l: 7, gf: 33, ga: 31, gd: "+2", pts: 27 },
    { pos: 4, team: "ATX United - Gold", gp: 16, w: 7, d: 2, l: 7, gf: 41, ga: 34, gd: "+7", pts: 23 },
    { pos: 5, team: "Celtic Cowboys [Premier]", gp: 16, w: 6, d: 2, l: 8, gf: 25, ga: 35, gd: "-10", pts: 20 },
    { pos: 6, team: "Austin Express FC", gp: 16, w: 6, d: 1, l: 9, gf: 45, ga: 48, gd: "-3", pts: 19 },
    { pos: 7, team: "[Sporting Waterloo Premier]", gp: 16, w: 6, d: 1, l: 9, gf: 20, ga: 32, gd: "-12", pts: 19 },
    { pos: 8, team: "Lokomotiv Zilker", gp: 16, w: 5, d: 1, l: 10, gf: 33, ga: 48, gd: "-15", pts: 16 },
    { pos: 9, team: "Merit FC", gp: 16, w: 2, d: 3, l: 11, gf: 16, ga: 49, gd: "-33", pts: 9 },
  ],
  "2022/23": [
    { pos: 1, team: "Austin Thunder", gp: 18, w: 13, d: 2, l: 3, gf: 55, ga: 24, gd: "+31", pts: 41 },
    { pos: 2, team: "ATX United - Gold", gp: 18, w: 12, d: 3, l: 3, gf: 43, ga: 17, gd: "+26", pts: 39 },
    { pos: 3, team: "Caledonians", gp: 18, w: 7, d: 5, l: 6, gf: 32, ga: 28, gd: "+4", pts: 26 },
    { pos: 4, team: "Austin Express FC", gp: 18, w: 8, d: 2, l: 8, gf: 40, ga: 39, gd: "+1", pts: 26 },
    { pos: 5, team: "ATX United - Red", gp: 18, w: 7, d: 5, l: 6, gf: 24, ga: 29, gd: "-5", pts: 26 },
    { pos: 6, team: "Merit FC", gp: 18, w: 6, d: 6, l: 6, gf: 39, ga: 33, gd: "+6", pts: 24 },
    { pos: 7, team: "ATX United - Green", gp: 18, w: 6, d: 5, l: 7, gf: 38, ga: 45, gd: "-7", pts: 23 },
    { pos: 8, team: "Lokomotiv Zilker", gp: 18, w: 7, d: 2, l: 9, gf: 35, ga: 46, gd: "-11", pts: 23 },
    { pos: 9, team: "Motive FC II", gp: 18, w: 5, d: 5, l: 8, gf: 25, ga: 31, gd: "-6", pts: 20 },
    { pos: 10, team: "[delete]", gp: 18, w: 1, d: 1, l: 16, gf: 17, ga: 56, gd: "-39", pts: 4 },
  ],
  "2021/22": [
    { pos: 1, team: "Austin Express FC", gp: 18, w: 13, d: 1, l: 4, gf: 58, ga: 34, gd: "+24", pts: 40 },
    { pos: 2, team: "Lokomotiv Zilker", gp: 18, w: 11, d: 5, l: 2, gf: 54, ga: 21, gd: "+33", pts: 38 },
    { pos: 3, team: "Austin Thunder", gp: 18, w: 11, d: 3, l: 4, gf: 51, ga: 27, gd: "+24", pts: 36 },
    { pos: 4, team: "Merit FC", gp: 18, w: 9, d: 3, l: 6, gf: 39, ga: 35, gd: "+4", pts: 30 },
    { pos: 5, team: "ATX United - Gold", gp: 18, w: 8, d: 5, l: 5, gf: 36, ga: 21, gd: "+15", pts: 29 },
    { pos: 6, team: "Caledonians", gp: 18, w: 8, d: 1, l: 9, gf: 34, ga: 29, gd: "+5", pts: 25 },
    { pos: 7, team: "ATX United - Green", gp: 18, w: 7, d: 3, l: 8, gf: 36, ga: 46, gd: "-10", pts: 24 },
    { pos: 8, team: "ATX United - Red", gp: 18, w: 5, d: 1, l: 12, gf: 29, ga: 44, gd: "-15", pts: 16 },
    { pos: 9, team: "[delete]", gp: 18, w: 3, d: 1, l: 14, gf: 24, ga: 55, gd: "-31", pts: 10 },
    { pos: 10, team: "[Wickham F.C.]", gp: 18, w: 3, d: 1, l: 14, gf: 25, ga: 74, gd: "-49", pts: 10 },
  ],
};

const seasons = [...Object.keys(standingsBySeason), "2020/21"];
const crestColors = [
  "linear-gradient(145deg, #ef2025 0 50%, #ffffff 50%)",
  "linear-gradient(145deg, #0c8f3e 0 50%, #55c9e8 50%)",
  "linear-gradient(145deg, #e0ad08 0 50%, #151515 50%)",
  "linear-gradient(145deg, #1424d4 0 50%, #c8cbd5 50%)",
  "linear-gradient(145deg, #191273 0 50%, #ffffff 50%)",
  "linear-gradient(145deg, #ff1844 0 50%, #ffffff 50%)",
  "linear-gradient(145deg, #6e12dc 0 50%, #1dc8b7 50%)",
  "linear-gradient(145deg, #060606 0 50%, #ffe629 50%)",
  "linear-gradient(145deg, #103b76 0 50%, #55d735 50%)",
  "linear-gradient(145deg, #9d13e3 0 50%, #050505 50%)",
];

export default function StandingsPage() {
  const [season, setSeason] = useState("2026/27");
  const standings = standingsBySeason[season];

  function changeSeason(nextSeason: string) {
    setSeason(nextSeason);
  }

  return (
    <main className="teamPage" id="top">
      <SiteNav />

      <section className="teamHero standingsHero">
        <div className="teamHeroShade" />
        <div className="teamHeroContent">
          <p className="eyebrow">Caledonians FC · AMSA</p>
          <h1>Standings.</h1>
          <p>Follow our league position across current and previous seasons.</p>
        </div>
      </section>

      <section className="standingsSection section">
        <div className="standingsHeader">
          <div>
            <p className="kicker">AMSA Premier Division</p>
            <h2>{season} standings.</h2>
          </div>
          <label className="seasonSelect">
            <span>Select season</span>
            <select value={season} onChange={(event) => changeSeason(event.target.value)}>
              {seasons.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>

        {standings?.length > 0 ? <div className="tableScroll">
          <table className="standingsTable">
            <thead>
              <tr>
                <th>#</th><th>Team</th><th>GP</th><th>W</th><th>D</th>
                <th>L</th><th>GF</th><th>GA</th><th>GD</th><th>PTS</th>
              </tr>
            </thead>
            <tbody>
              {standings.map((row, index) => (
                <tr className={row.team === "Caledonians" ? "caledoniansRow" : ""} key={row.team}>
                  <td>{row.pos}</td>
                  <td>
                    {row.team === "Caledonians" ? (
                      <img
                        className="standingClubBadge"
                        src="/caledonians-badge-hq.png"
                        alt=""
                      />
                    ) : (
                      <span
                        className="tableCrest"
                        style={{ background: crestColors[index % crestColors.length] }}
                      />
                    )}
                    {row.team}
                  </td>
                  <td>{row.gp}</td><td>{row.w}</td><td>{row.d}</td>
                  <td>{row.l}</td><td>{row.gf}</td><td>{row.ga}</td>
                  <td>{row.gd}</td><td><strong>{row.pts}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div> : (
          <div className="archiveNotice">
            <p className="kicker">
              {season === "2026/27" ? "New season" : "Historical season"}
            </p>
            <h3>{season} standings</h3>
            <p>
              {season === "2026/27"
                ? "The table will appear here once the new AMSA season begins and official standings are published."
                : "The 2020/21 table is available through the official Austin Men's Soccer Association archive."}
            </p>
            <a href="https://austinmenssoccer.com/" target="_blank" rel="noreferrer">
              Visit the AMSA website <span className="arrowIcon" aria-hidden="true" />
            </a>
          </div>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
