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

const chartPoints = leagueFinishes
  .map((row, index) => `${35 + index * 56},${25 + (row.pos - 1) * 19}`)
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
          <p className="kicker">Premier Division</p>
          <h2>League history.</h2>
          <p>
            Caledonians first reached the Premier Division in 2003 and has
            remained there ever since. The records below show every season
            currently available in the club archive.
          </p>
        </div>

        <div className="historyStats" aria-label="League history highlights">
          <div><strong>2003</strong><span>Premier Division debut</span></div>
          <div><strong>0</strong><span>Relegations from Premier</span></div>
          <div><strong>1</strong><span>Premier Division title</span></div>
          <div><strong>3</strong><span>Runner-up finishes</span></div>
        </div>

        <div className="leagueChart" aria-label="Chart of Caledonians league finishing positions">
          <div className="chartScale"><span>1st</span><span>5th</span><span>9th</span></div>
          <svg viewBox="0 0 970 205" role="img" aria-labelledby="chart-title">
            <title id="chart-title">League finishing position by season</title>
            <line x1="35" y1="25" x2="931" y2="25" />
            <line x1="35" y1="101" x2="931" y2="101" />
            <line x1="35" y1="177" x2="931" y2="177" />
            <polyline points={chartPoints} />
            {leagueFinishes.map((row, index) => (
              <g key={row.season}>
                <circle cx={35 + index * 56} cy={25 + (row.pos - 1) * 19} r="5" />
                {(index % 2 === 0 || index === leagueFinishes.length - 1) && (
                  <text x={35 + index * 56} y="200" textAnchor="middle">{row.season.slice(2)}</text>
                )}
              </g>
            ))}
          </svg>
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
