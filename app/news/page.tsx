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
        <a className="newsIndexCard" href="/news/new-website">
          <img src="/home-teams.jpeg" alt="Caledonians FC first team" />
          <div>
            <span>Club news · July 24, 2026</span>
            <h3>Caledonians FC launches its new club website.</h3>
            <p>
              Our new online home brings fixtures, standings, team information,
              club history and news together in one place.
            </p>
            <strong>Read article <Arrow /></strong>
          </div>
        </a>
      </section>
      <InstagramFeed />
      <SiteFooter />
    </main>
  );
}
