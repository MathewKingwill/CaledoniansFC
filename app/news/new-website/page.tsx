import SiteNav from "../../components/SiteNav";
import SiteFooter from "../../components/SiteFooter";

export default function NewWebsiteArticle() {
  return (
    <main className="teamPage" id="top">
      <SiteNav />
      <article className="newsArticle">
        <header className="newsArticleHeader">
          <p className="eyebrow">Club news · July 24, 2026</p>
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
            Caledonians FC is proud to launch a new website that gives the club
            a clear, modern home online while celebrating more than 30 years of
            grassroots football in Austin.
          </p>

          <h2>Growing with Caledonians.</h2>
          <p>
            This launch is the beginning of a growing digital archive for the
            club. Future news, team updates and stories from across Caledonians
            FC will be shared here as the club continues its next chapter.
          </p>

          <a className="solidButton" href="/news">Back to news</a>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
