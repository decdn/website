import { links } from "@/lib/links";
import {
  HERO_FIGURES,
  HERO_BADGE,
  HERO_HEADLINE,
  HERO_LEAD,
  HERO_STATUS,
} from "@/lib/copy";
import { highlightBrand } from "@/components/brand";
import { Figure } from "@/components/ui/Figure";
import { Frame } from "@/components/ui/Frame";
import { GitHubIcon, LitepaperIcon } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HeroTerminal } from "@/components/home/hero/HeroTerminal";

export function Hero() {
  return (
    <Frame id="intro" tone="paper" className="overflow-hidden">
      <SectionHeader
        index="01"
        label="Hero"
        badge={
          <span className="meta rise rise-0 inline-flex items-center gap-2 rounded border border-current px-2 py-1 text-whisper-text">
            <span aria-hidden className="status-live" />
            {HERO_BADGE}
          </span>
        }
      />

      <div className="mt-10 flex flex-col gap-8 @4xl:gap-12">
        <h1
          id="intro-h"
          className="hug flex flex-col text-h1 leading-[0.9] font-semibold"
        >
          <span className="rise rise-1">{HERO_HEADLINE[0]}</span>{" "}
          {/* The space joins the two lines in the HTML text, so a reader that
              strips tags gets two words; a flex container drops a
              whitespace-only text node, so the layout does not change. */}
          <span className="rise rise-2 pl-[7vw]">
            {HERO_HEADLINE[1]}
            <span aria-hidden className="text-whisper">
              .
            </span>
          </span>
        </h1>

        {/* At @4xl the stats and the status link share row 2 so they
            baseline-align; below it, DOM order stacks lead/CTAs, stats,
            terminal, then the link. */}
        <div className="grid gap-y-10 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,440px)] @4xl:items-start @4xl:gap-x-12 @4xl:gap-y-14">
          <div className="flex flex-col gap-10 @4xl:col-start-1 @4xl:row-start-1 @4xl:gap-16">
            <p className="rise rise-3 max-w-[64ch] text-body leading-[1.65]">
              {highlightBrand(HERO_LEAD)}
            </p>

            {/* One primary action; the litepaper and GitHub sit beside it as
                quieter text links so the eye lands on the try-it section.
                Below @md all three stack, one per line; above it the links
                wrap under the button when the column is too narrow. */}
            <div className="rise rise-4 flex flex-col items-start gap-x-8 gap-y-5 @md:flex-row @md:flex-wrap @md:items-center">
              <a className="cta-primary" href="#try">
                try it out
                <span className="arrow" aria-hidden>
                  →
                </span>
              </a>
              <div className="flex flex-col items-start gap-y-5 @md:flex-row @md:gap-x-8">
                <a
                  className="underline-brutal text-[0.875rem] font-medium tracking-[0.14em] uppercase opacity-70 hover:opacity-100"
                  href={links.litepaper}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LitepaperIcon />
                  litepaper
                  <span className="arrow" aria-hidden>
                    →
                  </span>
                </a>
                {/* The label dims through its colour rather than opacity so
                    the GitHub mark can stay solid black, as GitHub's logo
                    guidelines ask. */}
                <a
                  className="underline-brutal text-[0.875rem] font-medium tracking-[0.14em] uppercase text-ink/70! hover:text-ink!"
                  href={links.github}
                >
                  <span className="inline-flex text-ink">
                    <GitHubIcon />
                  </span>
                  GitHub
                  <span className="arrow" aria-hidden>
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="rise rise-5 grid grid-cols-2 gap-y-4 @xl:grid-cols-4 @4xl:col-start-1 @4xl:row-start-2 @4xl:self-baseline">
            {HERO_FIGURES.map((figure) => (
              <Figure key={figure.label} {...figure} />
            ))}
          </div>

          <HeroTerminal className="block w-full @4xl:col-start-2 @4xl:row-start-1" />

          {/* Mirrors Figure's label/value lines so it baseline-aligns with
              the stat strip beside it. */}
          <a
            className="hero-status rise rise-5 flex flex-col gap-1 justify-self-start @4xl:col-start-2 @4xl:row-start-2 @4xl:self-baseline"
            href={links.stats}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="meta text-ink opacity-60">
              {HERO_STATUS.label}
            </span>
            <span className="flex items-center gap-3 text-body font-medium tracking-[-0.01em]">
              <span aria-hidden className="status-live" />
              <span className="hero-status-text inline-flex items-center gap-2">
                {HERO_STATUS.value}
                <span className="arrow" aria-hidden>
                  →
                </span>
              </span>
            </span>
          </a>
        </div>
      </div>
    </Frame>
  );
}
