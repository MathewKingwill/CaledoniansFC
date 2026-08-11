import SiteNav from "./components/SiteNav";
import SiteFooter from "./components/SiteFooter";
import InstagramFeed from "./components/InstagramFeed";

const programs = [
  {
    title: "Teams",
    copy: "Meet our Prems and Over 40s squads.",
    image: "/home-teams.jpeg",
    href: "/teams/prems",
  },
  {
    title: "History",
    copy: "More than 30 years of Caledonians football in Austin.",
    image: "/home-history.jpeg",
    href: "/club/history",
  },
  {
    title: "About",
    copy: "Learn about our club, league and football community.",
    image: "/home-about.jpeg",
    href: "/club",
  },
];

const featuredPlayers = [
  {
    number: 1,
    first: "Mathew",
    last: "Kingwill",
    position: "Goalkeeper",
    image: "/players/mathew-kingwill.jpeg",
  },
  {
    number: 4,
    first: "Cuan",
    last: "Kingwill",
    position: "Defender",
    image: "/players/cuan-kingwill.jpeg",
  },
  {
    number: 10,
    first: "Juni",
    last: "Ribero",
    position: "Midfielder",
    image: "/players/juni-ribero.jpeg",
  },
];

function Arrow() {
  return <span className="arrowIcon" aria-hidden="true" />;
}

export default function Home() {
  return (
    <main id="top">
      <SiteNav />

      <section className="hero" id="top">
        <div className="heroShade" />
        <div className="heroContent">
          <p className="eyebrow">Austin, Texas · Est. 1995</p>
          <h1>
            One of the oldest
            <span>football clubs in Austin</span>
          </h1>
          <div className="heroBottom">
            <a className="circleLink" href="#club" aria-label="Explore the club">Explore</a>
          </div>
        </div>
        <div className="sideLabel">Caledonians FC · Austin</div>
      </section>

      <section className="intro section" id="club">
        <div className="sectionLabel">
          <p>Our club</p>
        </div>
        <div className="introCopy">
          <h2>
            Providing a place to keep playing the beautiful game for over 30
            years.
          </h2>
          <div className="introDetails">
            <p>
              Since 1995, Caledonians FC has given players from across Austin a
              place to play grassroots football, connect and keep playing the
              game they love.
            </p>
            <a className="textLink" href="#join">Discover Caledonians <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="football section" id="football">
        <div className="sectionHeading">
          <div className="sectionLabel light">
            <p>Learn more</p>
          </div>
          <h2>EXPLORE<br />CALEDONIANS FC</h2>
        </div>
        <div className="programGrid">
          {programs.map((program) => (
            <a
              className="programCard"
              href={program.href}
              key={program.title}
            >
              <img src={program.image} alt="" />
              <div className="programShade" />
              <div className="programText">
                <h3>{program.title}</h3>
                <p>{program.copy}</p>
                <span className="cardArrow"><Arrow /></span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="squadShowcase section" id="squad">
        <div className="squadShowcaseHeading">
          <p className="kicker">First team</p>
          <h2>Meet the squad.</h2>
          <p>Meet the 2026/27 Caledonians FC First Team squad.</p>
        </div>
        <div className="squadPreviewGrid">
          {featuredPlayers.map((player) => (
            <article className="squadPreviewCard" key={player.number}>
              <img src={player.image} alt={`${player.first} ${player.last}`} />
              <div className="squadPreviewShade" />
              <span className="squadPreviewPosition">{player.position}</span>
              <div className="squadPreviewIdentity">
                <strong>{player.number}</strong>
                <div>
                  <span>{player.first}</span>
                  <h3>{player.last}</h3>
                </div>
              </div>
            </article>
          ))}
        </div>
        <a className="solidButton squadButton" href="/teams/prems">
          View full squad <Arrow />
        </a>
      </section>

      <section className="fixtures section" id="fixtures">
        <div className="sectionLabel">
          <p>Match centre</p>
        </div>
        <div className="fixturesContent">
          <div className="fixturesTitle">
            <p className="kicker">Next up</p>
            <h2>Upcoming fixtures.</h2>
            <p className="muted">
              View Caledonians&apos; upcoming matches, kick-off times and results.
            </p>
          </div>
          <div className="scheduleCard">
            <div className="scheduleCardTop">
              <span>Official AMSA schedule</span>
              <span>Season fixtures &amp; results</span>
            </div>
            <div className="scheduleCardBody">
              <img
                className="officialBadge matchBadge"
                src="/caledonians-badge-hq.png"
                alt="Caledonians Football Club badge"
              />
              <div>
                <strong>Caledonians FC</strong>
                <span>Austin Men&apos;s Soccer Association</span>
              </div>
              <a href="/fixtures">
                Open fixtures page <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="homeNews section" id="news">
        <div className="sectionLabel">
          <p>Latest news</p>
        </div>
        <div className="homeNewsContent">
          <div className="homeNewsHeading">
            <p className="kicker">From the club</p>
            <h2>News from Caledonians.</h2>
          </div>
          <a className="newsFeatureCard" href="/news/pre-season-2026-27">
            <div className="newsFeatureImage posterImage">
              <img
                src="/preseason-2026-27.png"
                alt="Caledonians FC 2026/27 pre-season schedule"
              />
            </div>
            <div className="newsFeatureCopy">
              <span>First Team · 11 August 2026</span>
              <h3>Caledonians confirm 2026/27 pre-season schedule.</h3>
              <p>
                The Callies will face Troncos FC and Tusker ATX before the AMSA
                Premier Division campaign begins on 13 September.
              </p>
              <strong>Read article <Arrow /></strong>
            </div>
          </a>
          <a className="textLink" href="/news">View all news <Arrow /></a>
        </div>
      </section>

      <InstagramFeed />

      <section className="sponsors section" id="sponsors">
        <div className="sectionLabel">
          <p>Our sponsors</p>
        </div>
        <div className="sponsorsContent">
          <p className="kicker">Backing the badge</p>
          <h2>Partners in our<br />football story.</h2>
          <div className="sponsorPanel">
            <div>
              <p className="sponsorEyebrow">Support Caledonians FC</p>
              <h3>Put your brand behind one of Austin&apos;s oldest clubs.</h3>
            </div>
            <a
              className="outlineButton"
              href="/get-involved"
            >
              Become a sponsor today <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="join" id="join">
        <div className="joinImage" />
        <div className="joinShade" />
        <div className="joinContent">
          <p className="eyebrow">Wear the badge</p>
          <h2>Your next club<br />starts here.</h2>
          <a className="solidButton" href="/get-involved">Register your interest <Arrow /></a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
