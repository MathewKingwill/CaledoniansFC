import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import InstagramFeed from "../components/InstagramFeed";

function Arrow() {
  return <span className="arrowIcon" aria-hidden="true" />;
}

export default function NewsPage() {
  return (
    <main className="teamPage" id="top">
      <SiteNav />
      <section className="newsHero">
        <div className="newsHeroContent">
          <p className="eyebrow">Caledonians FC · Club updates</p>
          <h1>News.</h1>
          <p>The latest stories, announcements and updates from the club.</p>
        </div>
      </section>

      <section className="newsIndex section">
        <div className="newsIndexHeading">
          <p className="kicker">Latest story</p>
          <h2>From Caledonians FC.</h2>
        </div>
        <div className="newsIndexList">
          <a className="newsIndexCard preSeasonCard" href="/news/pre-season-2026-27">
            <img
              src="/preseason-2026-27.png"
              alt="Caledonians FC 2026/27 pre-season schedule"
            />
            <div>
              <span>First Team · 11 August 2026</span>
              <h3>Caledonians confirm 2026/27 pre-season schedule.</h3>
              <p>
                The Callies will face Troncos FC and Tusker ATX before the AMSA
                Premier Division campaign begins on 13 September.
              </p>
              <strong>Read article <Arrow /></strong>
            </div>
          </a>
          <a className="newsIndexCard" href="/news/new-website">
            <img src="/home-teams.jpeg" alt="Caledonians FC first team" />
            <div>
              <span>Club news · 31 July 2026</span>
              <h3>Caledonians FC launches its new club website.</h3>
              <p>
                Our new online home brings fixtures, standings, team
                information, club history and news together in one place.
              </p>
              <strong>Read article <Arrow /></strong>
            </div>
          </a>
        </div>
      </section>
      <InstagramFeed />
      <SiteFooter />
    </main>
  );
}
