"use client";

import { useEffect } from "react";

const INSTAGRAM_URL = "https://www.instagram.com/caledoniansfc/";

export default function InstagramFeed() {
  useEffect(() => {
    const processEmbeds = () => {
      const instagram = (
        window as typeof window & {
          instgrm?: { Embeds?: { process: () => void } };
        }
      ).instgrm;

      instagram?.Embeds?.process();
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.instagram.com/embed.js"]',
    );

    if (existingScript) {
      processEmbeds();
      existingScript.addEventListener("load", processEmbeds);
      return () => existingScript.removeEventListener("load", processEmbeds);
    }

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.instagram.com/embed.js";
    script.onload = processEmbeds;
    document.body.appendChild(script);

    return () => {
      script.onload = null;
    };
  }, []);

  return (
    <section className="instagramSection section" aria-labelledby="instagram-heading">
      <div className="instagramShell">
        <div className="instagramHeader">
          <div className="instagramAccount">
            <img
              src="/caledonians-badge-hq.png"
              alt=""
              aria-hidden="true"
            />
            <div>
              <p className="kicker">Instagram</p>
              <h2 id="instagram-heading">@caledoniansfc</h2>
              <p>Matchdays, club news and life with the Callies.</p>
            </div>
          </div>

          <a
            className="instagramFollowButton"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
          >
            View on Instagram
            <span className="arrowIcon" aria-hidden="true" />
          </a>
        </div>

        <div className="instagramProfileEmbed">
          <blockquote
            className="instagram-media"
            data-instgrm-permalink={INSTAGRAM_URL}
            data-instgrm-version="14"
          >
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              View @caledoniansfc on Instagram
            </a>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
