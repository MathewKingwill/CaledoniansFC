import SiteNav from "../../components/SiteNav";
import SiteFooter from "../../components/SiteFooter";

export default function Over40sPage() {
  return (
    <main className="teamPage" id="top">
      <SiteNav />
      <section className="teamHero over40Hero">
        <div className="teamHeroShade" />
        <div className="teamHeroContent">
          <p className="eyebrow">Caledonians FC · Teams</p>
          <h1>Over 40s.</h1>
          <p>Competing in the AMSA Over 40s Premier Division.</p>
        </div>
      </section>
      <section className="teamIntro section">
        <div className="sectionLabel"><p>Over 40s</p></div>
        <div>
          <p className="kicker">Keep playing</p>
          <h2>The beautiful game has no age limit.</h2>
          <p className="teamIntroCopy">
            Our Over 40s team competes in the AMSA Over 40s Premier Division,
            giving experienced players a competitive and welcoming place to
            keep representing Caledonians.
          </p>
          <a className="textLink" href="/get-involved">
            Join the team <span className="arrowIcon" aria-hidden="true" />
          </a>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
