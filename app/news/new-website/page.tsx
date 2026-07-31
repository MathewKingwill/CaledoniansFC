import SiteNav from "../../components/SiteNav";
import SiteFooter from "../../components/SiteFooter";

export default function NewWebsiteArticle() {
  return (
    <main className="teamPage" id="top">
      <SiteNav />
      <article className="newsArticle">
        <header className="newsArticleHeader">
          <p className="eyebrow">Club news · 31 July 2026</p>
          <h1>Caledonians FC launches its new club website.</h1>
          <p>
            A new digital home designed to bring players, supporters, partners
            and the wider Austin football community closer to the club.
          </p>
        </header>

        <figure className="newsArticleHero">
          <img src="/home-teams.jpeg" alt="Caledonians FC first team" />
        </figure>

        <div className="newsArticleBody">
          <p className="articleLead">
            Founded in 1995, Caledonians FC has been part of Austin&apos;s
            grassroots football community for more than 30 years. This website
            gives the club a stronger platform to share that history while
            building toward a sustainable future.
          </p>

          <h2>Building a sustainable future.</h2>
          <p>
            Our goal is to grow support through sponsorships and donations so
            we can keep football affordable and accessible for players across
            our community. The new site gives potential partners, supporters
            and players a clear way to learn about Caledonians, follow the club
            and get involved in its future.
          </p>
          <p>
            It will also serve as a home for club news, team information,
            fixtures, standings and the stories that connect past and present
            generations of Caledonians FC.
          </p>

          <a className="solidButton" href="/news">Back to news</a>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
