"use client";

import { useState } from "react";
import SiteNav from "../../components/SiteNav";
import SiteFooter from "../../components/SiteFooter";

type Player = {
  first: string;
  last: string;
  number: number;
  image?: string;
  instagram?: string;
};

const rosterGroups: { title: string; players: Player[] }[] = [
  {
    title: "Goalkeepers",
    players: [
      {
        first: "Mathew",
        last: "Kingwill",
        number: 1,
        image: "/players/mathew-kingwill.jpeg",
        instagram: "https://www.instagram.com/matkingwill",
      },
    ],
  },
  {
    title: "Defenders",
    players: [
      {
        first: "Cuan",
        last: "Kingwill",
        number: 4,
        image: "/players/cuan-kingwill.jpeg",
        instagram: "https://www.instagram.com/cuankingwill/",
      },
      { first: "Juan", last: "Reuda", number: 3 },
      {
        first: "Diego",
        last: "Rocha",
        number: 6,
        image: "/players/diego-rocha.jpeg",
        instagram: "https://www.instagram.com/diegitorocha",
      },
      {
        first: "Blake",
        last: "Mendoza",
        number: 2,
        image: "/players/blake-mendoza.jpeg",
        instagram: "https://www.instagram.com/blake.r.mendoza",
      },
      {
        first: "Mitch",
        last: "McKay",
        number: 15,
        image: "/players/mitch-mckay.jpeg",
        instagram: "https://www.instagram.com/mitch_mckay24",
      },
    ],
  },
  {
    title: "Midfielders",
    players: [
      { first: "Pato", last: "Padilla", number: 8 },
      {
        first: "Juni",
        last: "Ribero",
        number: 10,
        image: "/players/juni-ribero.jpeg",
        instagram: "https://www.instagram.com/jribeirobr",
      },
      { first: "Brien", last: "Avarlos", number: 12 },
    ],
  },
  {
    title: "Forwards",
    players: [
      { first: "Don", last: "McCarthy", number: 5 },
      { first: "Marco", last: "Del Vecchio", number: 11 },
      { first: "Masood", last: "Porsa", number: 14 },
      { first: "Theo", last: "Gievns", number: 9 },
      { first: "Sam", last: "Simpson", number: 13 },
      { first: "Jorge", last: "Rocha", number: 7 },
      {
        first: "Zack",
        last: "Wallace",
        number: 16,
        image: "/players/zack-wallace.jpeg",
      },
    ],
  },
];

export default function PremsPage() {
  const [activeGroup, setActiveGroup] = useState("Defenders");
  const selectedGroup =
    rosterGroups.find((group) => group.title === activeGroup) ?? rosterGroups[0];

  return (
    <main className="teamPage" id="top">
      <SiteNav />
      <section className="teamHero premsHero">
        <div className="teamHeroShade" />
        <div className="teamHeroContent">
          <p className="eyebrow">Caledonians FC · Teams</p>
          <h1>Prems.</h1>
          <p>Competitive football in the Austin Men&apos;s Soccer Association.</p>
        </div>
      </section>
      <section className="teamIntro section">
        <div className="sectionLabel"><p>Prems</p></div>
        <div>
          <p className="kicker">First team football</p>
          <h2>Our First Team.</h2>
          <p className="teamIntroCopy">
            Our First Team competes in the AMSA Premier Division, continuing an
            uninterrupted top-flight run that began in 2003.
          </p>
          <a className="textLink" href="/fixtures">
            View fixtures <span className="arrowIcon" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="rosterSection section">
        <div className="rosterHeading">
          <p className="kicker">Premier team</p>
          <h2>2026/27 roster.</h2>
        </div>
        <div className="rosterTabs" role="tablist" aria-label="Filter squad by position">
          {rosterGroups.map((group) => (
            <button
              className={group.title === selectedGroup.title ? "active" : ""}
              type="button"
              role="tab"
              aria-selected={group.title === selectedGroup.title}
              onClick={() => setActiveGroup(group.title)}
              key={group.title}
            >
              {group.title}
            </button>
          ))}
        </div>
        <section
          className="rosterPanel"
          role="tabpanel"
          aria-label={`${selectedGroup.title} squad members`}
        >
          <div className="rosterGallery">
            {selectedGroup.players.map((player) => (
              <article className="rosterPlayerCard" key={`${player.first}-${player.last}`}>
                <div className={player.image ? "rosterPlayerVisual" : "rosterPlayerVisual rosterPlayerPlaceholder"}>
                  {player.image ? (
                    <img src={player.image} alt={`${player.first} ${player.last}`} />
                  ) : (
                    <img src="/caledonians-badge-hq.png" alt="" />
                  )}
                  <div className="rosterPlayerShade" />
                  <div className="rosterPlayerIdentity">
                    <strong>{player.number}</strong>
                    <div>
                      <span>{player.first}</span>
                      <h3>{player.last}</h3>
                    </div>
                  </div>
                  {player.instagram && (
                    <a
                      className="rosterInstagram"
                      href={player.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${player.first} ${player.last} on Instagram`}
                    >
                      Instagram
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
      <SiteFooter />
    </main>
  );
}
