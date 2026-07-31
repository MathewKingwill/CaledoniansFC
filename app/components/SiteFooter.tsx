export default function SiteFooter() {
  return (
    <footer className="siteFooter">
      <div className="footerMain">
        <div className="footerStory">
          <div className="footerIdentity">
            <img
              className="officialBadge footerBadge"
              src="/caledonians-badge-hq.png"
              alt="Caledonians Football Club badge"
            />
            <div>
              <strong>Caledonians FC</strong>
              <span>Austin, Texas · Est. 1995</span>
            </div>
          </div>
          <p>
            Caledonians FC has been part of Austin&apos;s grassroots football
            community for more than 30 years. We are building a sustainable
            future that keeps the game affordable and accessible.
          </p>
          <a className="footerEmail" href="mailto:caledoniansfootballclub@gmail.com">
            caledoniansfootballclub@gmail.com
          </a>
        </div>

        <nav className="footerNav" aria-label="Footer navigation">
          <div>
            <p>Club</p>
            <a href="/club">About</a>
            <a href="/club/history">History</a>
            <a href="/club/sponsors">Sponsors</a>
            <a href="/news">News</a>
          </div>
          <div>
            <p>Football</p>
            <a href="/teams/prems">First Team</a>
            <a href="/teams/over-40s">Over 40s</a>
            <a href="/fixtures">Fixtures</a>
            <a href="/standings">Standings</a>
          </div>
          <div>
            <p>Connect</p>
            <a href="/get-involved">Get involved</a>
            <a href="/club/sponsors">Become a sponsor</a>
            <a
              href="https://www.instagram.com/caledoniansfc"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
          </div>
        </nav>
      </div>

      <div className="footerCallout">
        <div>
          <span>Support grassroots football</span>
          <h2>Help build the club&apos;s next chapter.</h2>
        </div>
        <a href="/get-involved">
          Get involved <span className="arrowIcon" aria-hidden="true" />
        </a>
      </div>

      <div className="footerBottom">
        <span>© 2026 Caledonians FC</span>
        <span>UP THE CALLIES</span>
        <a
          href="https://unsplash.com/photos/an-aerial-view-of-a-city-with-a-river-running-through-it-8mbWSDki9so"
          target="_blank"
          rel="noreferrer"
        >
          Skyline photo: Ryan Duffy · Unsplash
        </a>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
