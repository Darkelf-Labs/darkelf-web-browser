import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { releases } from "@/data/releases";
import { asset } from "@/lib/asset";
import "./showcase.css";

export const metadata: Metadata = {
  title: "Darkelf Browser | Cocoa and Shadow",
  description: "Compare two open-source privacy browsers. Get Cocoa for Apple Silicon or Shadow for Windows, macOS and Linux.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Darkelf Browser | Cocoa and Shadow",
    description: "Explore the browsers, compare platforms and find your download.",
    url: "https://darkelfbrowser.com/",
    images: ["/icon.png"],
  },
};

export default function HomePage() {
  const cocoa = releases.find(r => r.product === "cocoa" && r.channel === "stable");
  const shadow = releases.find(r => r.product === "shadow" && r.channel === "stable");
  return (
    <div className="de">
      <div className="de-top">
        <div className="de-wrap">
          <Link href="/" className="de-brand">
            <Image src={asset("/icon.png")} width={44} height={44} alt="" />
            Darkelf
          </Link>
          <nav aria-label="Main">
            <a href="#compare">Browsers</a>
            <Link href="/security">Privacy</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/releases">Releases</Link>
          </nav>
          <Link className="de-all" href="/download-center">Downloads <span aria-hidden="true">↓</span></Link>
        </div>
      </div>
      <main>
        <section aria-label="Explore browsers" className="de-stage">
          <div className="de-wrap de-grid">
            <fieldset className="de-switch">
              <legend>Choose a browser to preview</legend>
              <label><input type="radio" name="edition" value="cocoa" defaultChecked />Cocoa</label>
              <label><input type="radio" name="edition" value="shadow" />Shadow</label>
            </fieldset>
            <div className="de-copy">
              <h1>Darkelf<br /><span className="de-c">Cocoa</span><span className="de-s">Shadow</span></h1>
              <div className="de-c">
                <p>A native browser for Apple Silicon. Block trackers and adjust protection for each site from the shield in your toolbar.</p>
                <Link className="de-get" href="/download-center#cocoa">Get Cocoa for Mac <span aria-hidden="true">↓</span></Link>
                <small>macOS 14+ · Apple Silicon {cocoa && <span>· v{cocoa.version}</span>}</small>
              </div>
              <div className="de-s">
                <p>Take the same browser across desktops. Shadow pairs tracker blocking with fingerprinting protection on Windows, Linux and Mac.</p>
                <Link className="de-get" href="/download-center#shadow">Get Shadow <span aria-hidden="true">↓</span></Link>
                <small>Windows · Linux · macOS {shadow && <span>· v{shadow.version}</span>}</small>
              </div>
            </div>
            <div className="de-shot">
              <Link className="de-c" href="/gallery">
                <Image src={asset("/gallery/cocoa-homepage.webp")} width={2048} height={1280} alt="Cocoa start page with green toolbar" priority />
                <span>Cocoa preview · Open gallery ↗</span>
              </Link>
              <Link className="de-s" href="/gallery">
                <Image src={asset("/gallery/shadow-homepage.png")} width={2880} height={1800} alt="Shadow start page with purple tabs" />
                <span>Shadow preview · Open gallery ↗</span>
              </Link>
            </div>
          </div>
        </section>
        <section id="compare" className="de-wrap de-compare">
          <h2>Which Darkelf fits your desktop?</h2>
          <div className="de-pair">
            <article>
              <h3>Cocoa</h3>
              <strong>Apple Silicon Macs</strong>
              <p>Choose Cocoa for a native Mac interface built with SwiftUI and WebKit. Open the shield to see the current site’s protection status or update your filters.</p>
              <Link href="/download-center#cocoa">Cocoa downloads →</Link>
            </article>
            <article>
              <h3>Shadow</h3>
              <strong>Windows, Linux and macOS</strong>
              <p>Choose Shadow for a consistent QtWebEngine interface across operating systems. Its ephemeral sessions limit the browsing data left behind when you close the browser.</p>
              <Link href="/download-center#shadow">Shadow install options →</Link>
            </article>
          </div>
          <div className="de-end">
            <b>Darkelf Labs</b>
            <Link href="/security">Privacy features</Link>
            <Link href="/releases">Release notes</Link>
            <a href="https://github.com/Darkelf-Labs">GitHub ↗</a>
            <a href="https://km-consultant.pro">Developer ↗</a>
          </div>
        </section>
      </main>
    </div>
  );
}
