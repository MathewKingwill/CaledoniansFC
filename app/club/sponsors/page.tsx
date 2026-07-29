import SiteNav from "../../components/SiteNav";
import SiteFooter from "../../components/SiteFooter";

function Arrow() {
  return <span className="arrowIcon" aria-hidden="true" />;
}

export default function SponsorsPage() {
  return (
    <main className="teamPage" id="top">
      <SiteNav />

      <section className="teamHero sponsorsHero">
        <div className="teamHeroShade" />
        <div className="teamHeroContent">
          <p className="eyebrow">Partners of Caledonians FC</p>
          <h1>Our<br />Sponsors.</h1>
          <p>Backing grassroots football and the next chapter of the club.</p>
        </div>
      </section>

      <section className="clubSponsors section">
        <div className="sectionLabel">
          <p>Sponsors</p>
        </div>
        <div className="clubSponsorsContent">
          <p className="kicker">Back the badge</p>
          <h2>Help write the next chapter.</h2>
          <p>
            Club partners help us keep grassroots football accessible and
            support Caledonians on and off the pitch. Sponsorship offers a
            meaningful connection with players, supporters and Austin&apos;s
            football community.
          </p>
          <div className="sponsorOpportunity">
            <strong>Become a Caledonians partner</strong>
            <span>Matchday · Kit · Community · Digital</span>
          </div>
          <a className="solidButton" href="/get-involved">
            Become a sponsor today <Arrow />
          </a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
