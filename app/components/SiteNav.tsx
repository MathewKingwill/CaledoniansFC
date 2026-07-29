"use client";

import { useState } from "react";

function Arrow() {
  return <span className="arrowIcon" aria-hidden="true" />;
}

export default function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<"club" | "teams" | null>(null);
  const closeMenu = () => {
    setMenuOpen(false);
    setOpenSubmenu(null);
  };
  const toggleMenu = () => {
    setMenuOpen((open) => {
      if (open) setOpenSubmenu(null);
      return !open;
    });
  };

  return (
    <nav className="nav" aria-label="Main navigation">
      <a className="brand" href="/" aria-label="Caledonians FC home">
        <img
          className="officialBadge headerBadge"
          src="/caledonians-badge-hq.png"
          alt="Caledonians Football Club badge"
        />
        <span>Caledonians<br />Football Club</span>
      </a>

      <button
        className="menuButton"
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        onClick={toggleMenu}
      >
        {menuOpen ? "Close" : "Menu"}
      </button>

      <div className={menuOpen ? "navLinks open" : "navLinks"} id="site-menu">
        <a href="/" onClick={closeMenu}>Home</a>
        <div className={openSubmenu === "club" ? "clubMenu submenuOpen" : "clubMenu"}>
          <a className="desktopMenuLink" href="/club" onClick={closeMenu}>
            Club <span className="menuChevron" aria-hidden="true">⌄</span>
          </a>
          <button
            className="mobileSubmenuButton"
            type="button"
            aria-expanded={openSubmenu === "club"}
            aria-controls="club-mobile-submenu"
            onClick={() => setOpenSubmenu(openSubmenu === "club" ? null : "club")}
          >
            Club <span className="menuChevron" aria-hidden="true" />
          </button>
          <div className="clubDropdown">
            <a href="/club" onClick={closeMenu}>About</a>
            <a href="/club/history" onClick={closeMenu}>History</a>
            <a href="/club/sponsors" onClick={closeMenu}>Sponsors</a>
          </div>
          {openSubmenu === "club" && (
            <div className="mobileSubmenuLinks" id="club-mobile-submenu">
              <a href="/club" onClick={closeMenu}>About</a>
              <a href="/club/history" onClick={closeMenu}>History</a>
              <a href="/club/sponsors" onClick={closeMenu}>Sponsors</a>
            </div>
          )}
        </div>
        <div className={openSubmenu === "teams" ? "clubMenu submenuOpen" : "clubMenu"}>
          <a className="desktopMenuLink" href="/teams/prems" onClick={closeMenu}>
            Teams <span className="menuChevron" aria-hidden="true">⌄</span>
          </a>
          <button
            className="mobileSubmenuButton"
            type="button"
            aria-expanded={openSubmenu === "teams"}
            aria-controls="teams-mobile-submenu"
            onClick={() => setOpenSubmenu(openSubmenu === "teams" ? null : "teams")}
          >
            Teams <span className="menuChevron" aria-hidden="true" />
          </button>
          <div className="clubDropdown">
            <a href="/teams/prems" onClick={closeMenu}>Prems</a>
            <a href="/teams/over-40s" onClick={closeMenu}>Over 40s</a>
          </div>
          {openSubmenu === "teams" && (
            <div className="mobileSubmenuLinks" id="teams-mobile-submenu">
              <a href="/teams/prems" onClick={closeMenu}>Prems</a>
              <a href="/teams/over-40s" onClick={closeMenu}>Over 40s</a>
            </div>
          )}
        </div>
        <a href="/fixtures" onClick={closeMenu}>Fixtures</a>
        <a href="/standings" onClick={closeMenu}>Standings</a>
        <a href="/news" onClick={closeMenu}>News</a>
        <a className="navCta" href="/get-involved" onClick={closeMenu}>
          Get involved <Arrow />
        </a>
      </div>
    </nav>
  );
}
