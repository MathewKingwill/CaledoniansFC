export default function SiteFooter() {
  return (
    <footer>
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
      <div className="socialStrip">
        <a
          className="socialCircle"
          href="https://www.instagram.com/caledoniansfc"
          target="_blank"
          rel="noreferrer"
          aria-label="Follow Caledonians FC on Instagram"
        >
          <span className="instagramGlyph" aria-hidden="true">
            <span />
          </span>
        </a>
      </div>
    </footer>
  );
}
