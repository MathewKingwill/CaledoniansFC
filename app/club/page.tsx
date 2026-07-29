import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";

function Arrow() {
  return <span className="arrowIcon" aria-hidden="true" />;
}

export default function ClubPage() {
  return (
    <main className="teamPage" id="top">
      <SiteNav />

      <section className="teamHero clubHero">
        <div className="teamHeroShade" />
        <div className="teamHeroContent">
          <p className="eyebrow">Austin, Texas · Est. 1995</p>
          <h1>The<br />Club.</h1>
          <p>
            More than 30 years of grassroots football, friendships and
            Caledonians tradition in Austin.
          </p>
        </div>
      </section>

      <section className="teamIntro section" id="about">
        <div className="sectionLabel">
          <p>About</p>
        </div>
        <div>
          <p className="kicker">Who we are</p>
          <h2>About us.</h2>
          <p className="teamIntroCopy">
            Founded in 1995, Caledonians FC has been part of Austin&apos;s
            grassroots football community for more than 30 years. Caledonians
            and Austin Blaze combined in 2000.
          </p>
          <p className="teamIntroCopy">
            The club reached the AMSA Premier Division in 2003 and has never
            been relegated.
          </p>
          <a className="textLink" href="/get-involved">Get involved <Arrow /></a>
        </div>
      </section>

      <section className="faqSection section">
        <div className="sectionLabel">
          <p>FAQ</p>
        </div>
        <div className="faqContent">
          <p className="kicker">Club information</p>
          <h2>Frequently asked questions.</h2>
          <div className="faqList">
            <details open>
              <summary>WHEN DO WE PLAY?</summary>
              <p>
                Our season is split into fall and spring, with nine games in
                each half. Matches run from September through May for a total
                of 18 games per season.
              </p>
            </details>
            <details>
              <summary>WHERE DO WE PLAY?</summary>
              <p>
                We play our AMSA fixtures at Onion Creek Soccer Complex in
                Austin.
              </p>
            </details>
            <details>
              <summary>WHAT LEAGUE DO WE PLAY IN?</summary>
              <p>
                We compete in the{" "}
                <a
                  href="https://austinmenssoccer.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Austin Men&apos;s Soccer Association
                </a>
                .
              </p>
            </details>
            <details>
              <summary>WHAT TEAMS DO WE HAVE?</summary>
              <p>
                We currently have a Premier team and an Over 40s team.
              </p>
            </details>
            <details>
              <summary>HOW DO I JOIN?</summary>
              <p>
                Reach out through our email at{" "}
                <a href="mailto:caledoniansfootballclub@gmail.com">
                  caledoniansfootballclub@gmail.com
                </a>{" "}
                or DM us on{" "}
                <a
                  href="https://www.instagram.com/caledoniansfc"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram
                </a>
                .
              </p>
            </details>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
