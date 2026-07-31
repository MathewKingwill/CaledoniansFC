import SiteNav from "../../components/SiteNav";
import SiteFooter from "../../components/SiteFooter";

const leagueFinishes = [
  { season: "2008/09", pos: 5, displayPos: "5", gp: 18, w: 7, d: 3, l: 8, gf: 26, ga: 40, gd: "-14", pts: 24 },
  { season: "2009/10", pos: 9, displayPos: "9", gp: 18, w: 3, d: 5, l: 10, gf: 24, ga: 56, gd: "-32", pts: 14 },
  { season: "2010/11", pos: 5, displayPos: "5", gp: 18, w: 8, d: 2, l: 8, gf: 35, ga: 33, gd: "+2", pts: 26 },
  { season: "2011/12", pos: 7, displayPos: "7", gp: 18, w: 7, d: 2, l: 9, gf: 36, ga: 37, gd: "-1", pts: 23 },
  { season: "2012/13", pos: 4, displayPos: "4", gp: 18, w: 9, d: 3, l: 6, gf: 39, ga: 37, gd: "+2", pts: 30 },
  { season: "2013/14", pos: 7, displayPos: "7", gp: 14, w: 4, d: 2, l: 8, gf: 23, ga: 38, gd: "-15", pts: 14 },
  { season: "2015/16", pos: 2, displayPos: "🥈 2", gp: 18, w: 12, d: 1, l: 5, gf: 51, ga: 22, gd: "+29", pts: 37 },
  { season: "2016/17", pos: 2, displayPos: "🥈 2", gp: 18, w: 11, d: 3, l: 4, gf: 46, ga: 28, gd: "+18", pts: 36 },
  { season: "2017/18", pos: 2, displayPos: "🥈 2", gp: 18, w: 11, d: 3, l: 4, gf: 51, ga: 28, gd: "+23", pts: 36 },
  { season: "2018/19", pos: 1, displayPos: "🥇 1", gp: 17, w: 13, d: 2, l: 2, gf: 50, ga: 18, gd: "+32", pts: 41 },
  { season: "2019/20", pos: 5, displayPos: "5", gp: 13, w: 5, d: 3, l: 5, gf: 26, ga: 25, gd: "+1", pts: 18 },
  { season: "2020/21", pos: 5, displayPos: "5", gp: 9, w: 3, d: 3, l: 3, gf: 16, ga: 18, gd: "-2", pts: 12 },
  { season: "2021/22", pos: 6, displayPos: "6", gp: 18, w: 8, d: 1, l: 9, gf: 34, ga: 29, gd: "+5", pts: 25 },
  { season: "2022/23", pos: 3, displayPos: "🥉 3", gp: 18, w: 7, d: 5, l: 6, gf: 32, ga: 28, gd: "+4", pts: 26 },
  { season: "2023/24", pos: 3, displayPos: "🥉 3", gp: 16, w: 9, d: 0, l: 7, gf: 33, ga: 31, gd: "+2", pts: 27 },
  { season: "2024/25", pos: 5, displayPos: "5", gp: 18, w: 10, d: 3, l: 5, gf: 45, ga: 33, gd: "+12", pts: 33 },
  { season: "2025/26", pos: 3, displayPos: "🥉 3", gp: 18, w: 11, d: 3, l: 4, gf: 46, ga: 28, gd: "+18", pts: 36 },
];

const earlyLeagueFinishes = [
  { season: "2000/01", pos: 1, division: "DIV 2", promoted: true },
  { season: "2001/02", pos: 3, division: "DIV 1", promoted: false },
  { season: "2002/03", pos: 1, division: "DIV 1", promoted: true },
  { season: "2003/04", pos: 3, division: "PREMIER", promoted: false },
  { season: "2004/05", pos: 4, division: "PREMIER", promoted: false },
  { season: "2005/06", pos: 3, division: "PREMIER", promoted: false },
  { season: "2006/07", pos: 4, division: "PREMIER", promoted: false },
  { season: "2007/08", pos: 3, division: "PREMIER", promoted: false },
];

const chartFinishes = [
  ...earlyLeagueFinishes,
  ...leagueFinishes.map((row) => ({
    season: row.season,
    pos: row.pos,
    division: "PREMIER",
    promoted: false,
  })),
];

const chartY = (division: string, position: number) => {
  const divisionTop = division === "PREMIER" ? 24 : division === "DIV 1" ? 101 : 178;
  return divisionTop + (position - 1) * 7;
};

const chartPoints = chartFinishes
  .map((row, index) => `${88 + index * 45},${chartY(row.division, row.pos)}`)
  .join(" ");

export default function HistoryPage() {
  return (
    <main className="teamPage" id="top">
      <SiteNav />

      <section className="teamHero historyHero">
        <div className="teamHeroShade" />
        <div className="teamHeroContent">
          <p className="eyebrow">Caledonians FC · Since 1995</p>
          <h1>Our<br />History.</h1>
          <p>Three decades of grassroots football in Austin.</p>
        </div>
      </section>

      <section className="clubHistory section">
        <div className="historyContent">
          <p className="kicker">The Caledonians story</p>
          <h2>Club Milestones</h2>
          <div className="milestoneTimeline">
            <article>
              <div className="milestoneYear">1995</div>
              <div><span>Foundation</span><h3>The club was founded in Austin.</h3></div>
            </article>
            <article>
              <div className="milestoneYear">2000</div>
              <div>
                <span>Joining forces</span>
                <h3>Caledonians and Austin Blaze combine.</h3>
              </div>
            </article>
            <article>
              <div className="milestoneYear">2003</div>
              <div>
                <span>Premier arrival</span>
                <h3>
                  Caledonians promoted to the Premier Division for the first
                  time.
                </h3>
              </div>
            </article>
            <article>
              <div className="milestoneYear">2019</div>
              <div><span>Champions</span><h3>The club clinched its first Premier Division title in over a decade.</h3></div>
            </article>
            <article>
              <div className="milestoneYear">2020</div>
              <div><span>25 years</span><h3>Caledonians celebrated 25 years of grassroots football.</h3></div>
            </article>
            <article>
              <div className="milestoneYear milestoneToday">Now</div>
              <div>
                <span>The legacy continues</span>
                <h3>
                  New generations continue one of Austin&apos;s longest Premier
                  Division legacies while keeping grassroots football open to
                  players across the city.
                </h3>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="recordSection section">
        <div className="recordHeading">
          <p className="kicker">The rise to Premier</p>
          <h2>League history.</h2>
          <p>
            Caledonians climbed from Division 2 through Division 1 before
            reaching the Premier Division in 2003. The club has remained in
            Premier ever since.
          </p>
        </div>

        <div className="historyStats" aria-label="League history highlights">
          <div><strong>2003</strong><span>Premier Division debut</span></div>
          <div><strong>0</strong><span>Relegations from Premier</span></div>
          <div><strong>1</strong><span>Premier Division title</span></div>
          <div><strong>3</strong><span>Runner-up finishes</span></div>
        </div>

        <div className="leagueJourney" aria-label="Caledonians league journey and Premier Division finishing positions">
          <div className="leagueChart" aria-label="Chart of Caledonians Premier Division finishing positions">
            <svg viewBox="0 0 1200 255" role="img" aria-labelledby="chart-title">
              <title id="chart-title">Caledonians league journey from Division 2 to the Premier Division</title>
              <rect className="tierBand tierPremier" x="70" y="8" width="1110" height="78" />
              <rect className="tierBand tierOne" x="70" y="86" width="1110" height="77" />
              <rect className="tierBand tierTwo" x="70" y="163" width="1110" height="76" />
              <line x1="70" y1="86" x2="1180" y2="86" />
              <line x1="70" y1="163" x2="1180" y2="163" />
              <text className="tierLabel" x="4" y="48">PREM</text>
              <text className="tierLabel" x="12" y="126">DIV 1</text>
              <text className="tierLabel" x="12" y="202">DIV 2</text>
              <polyline points={chartPoints} />
              {chartFinishes.map((row, index) => (
                <g key={row.season}>
                  <circle
                    className={
                      row.season === "2018/19"
                        ? "championPoint"
                        : row.promoted
                          ? "promotionPoint"
                          : "finishPoint"
                    }
                    cx={88 + index * 45}
                    cy={chartY(row.division, row.pos)}
                    r={row.promoted || row.season === "2018/19" ? "7" : "5"}
                  >
                    <title>{`${row.season}: ${row.division}, ${row.pos}${row.pos === 1 ? "st" : row.pos === 2 ? "nd" : row.pos === 3 ? "rd" : "th"}${row.promoted ? " — promoted" : ""}`}</title>
                  </circle>
                  {row.season === "2018/19" && (
                    <text
                      className="championTrophy"
                      x={88 + index * 45}
                      y={chartY(row.division, row.pos) - 13}
                      textAnchor="middle"
                      aria-label="League champions"
                    >
                      🏆
                    </text>
                  )}
                  {(index % 2 === 0 || index === chartFinishes.length - 1) && (
                    <text x={88 + index * 45} y="252" textAnchor="middle">{row.season.slice(2)}</text>
                  )}
                </g>
              ))}
            </svg>
          </div>
        </div>

        <div className="historyTableWrap">
          <table className="historyTable">
            <thead>
              <tr>
                <th>Season</th><th>Pos</th><th>GP</th><th>W</th><th>D</th>
                <th>L</th><th>GF</th><th>GA</th><th>GD</th><th>Pts</th>
              </tr>
            </thead>
            <tbody>
              {leagueFinishes.map((row) => (
                <tr className={row.pos <= 3 ? "podiumFinish" : ""} key={row.season}>
                  <td>{row.season}</td><td>{row.displayPos}</td><td>{row.gp}</td>
                  <td>{row.w}</td><td>{row.d}</td><td>{row.l}</td>
                  <td>{row.gf}</td><td>{row.ga}</td><td>{row.gd}</td><td><strong>{row.pts}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
