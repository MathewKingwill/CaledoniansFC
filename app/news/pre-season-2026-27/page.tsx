import SiteNav from "../../components/SiteNav";
import SiteFooter from "../../components/SiteFooter";

export default function PreSeasonArticle() {
  return (
    <main className="teamPage" id="top">
      <SiteNav />
      <article className="newsArticle">
        <header className="newsArticleHeader">
          <p className="eyebrow">First Team · 11 August 2026</p>
          <h1>Caledonians confirm 2026/27 pre-season schedule.</h1>
          <p>
            Two competitive tests at Onion Creek will prepare the Callies for
            the start of the new AMSA Premier Division campaign.
          </p>
        </header>

        <figure className="newsArticleHero posterHero">
          <img
            src="/preseason-2026-27.png"
            alt="Caledonians FC 2026/27 pre-season schedule"
          />
        </figure>

        <div className="newsArticleBody">
          <p className="articleLead">
            Caledonians FC will begin preparations for the 2026/27 season with
            pre-season fixtures against Troncos Football Club and Tusker ATX
            before returning to AMSA Premier Division action in September.
          </p>

          <h2>First test: Troncos Football Club.</h2>
          <p>
            The Callies open pre-season against Troncos Football Club at Onion
            Creek on Sunday, 23 August. Troncos arrive with momentum after a
            successful campaign in which they finished second in Division Two,
            earning promotion to Division One for the new season.
          </p>

          <h2>Tusker ATX up next.</h2>
          <p>
            Our second pre-season test comes against Tusker ATX at Onion Creek
            on Sunday, 30 August. The Kenyan community-based club narrowly
            missed promotion last season after finishing third in Division
            One, making them another strong opponent as both teams prepare for
            the new campaign.
          </p>

          <h2>Premier Division begins in September.</h2>
          <p>
            Caledonians will then get the 2026/27 AMSA Premier Division season
            underway on Sunday, 13 September. The opening-day opponent, field
            and kick-off time remain to be confirmed and will be announced
            once the official schedule is released.
          </p>

          <p>
            Keep an eye on the club&apos;s fixtures page and social channels for
            confirmed match details and further pre-season updates.
          </p>

          <a className="solidButton" href="/news">Back to news</a>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
