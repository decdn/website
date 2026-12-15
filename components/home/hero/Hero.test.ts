import { describe, expect, it } from "vitest";
import { Hero } from "./Hero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HERO_BADGE, HERO_HEADLINE } from "@/lib/copy";
import { isValidElement, type ReactElement, type ReactNode } from "react";
import { attrs, childElements, findAll, textOf } from "@/test-utils/react-tree";

// Walking all of Hero() would call HeroTerminal, a client component whose
// hooks throw outside React, so pick the header element out of the Frame's
// direct children and render just that.
const headerEl = childElements(Hero()).find((el) => el.type === SectionHeader);
const header = SectionHeader(
  headerEl?.props as Parameters<typeof SectionHeader>[0],
);
const spans = findAll(header, "span");

describe("hero section header", () => {
  it("ends with the testnet badge in place of a timestamp", () => {
    expect(headerEl).toBeDefined();
    expect(textOf(header)).toMatch(new RegExp(`${HERO_BADGE}$`));
    expect(spans.map((s) => attrs(s).className)).not.toContain(
      "tabular-nums opacity-60",
    );
  });

  it("hides the badge's status dot from screen readers", () => {
    const dot = spans.find((s) => attrs(s).className === "status-live");
    expect(dot && attrs(dot)["aria-hidden"]).toBe(true);
  });
});

// Find the h1 without calling any component: findAll would expand
// HeroTerminal, whose hooks throw outside React.
function findHeading(node: ReactNode): ReactElement | undefined {
  if (Array.isArray(node)) {
    for (const n of node) {
      const found = findHeading(n);
      if (found) return found;
    }
    return undefined;
  }
  if (!isValidElement<{ children?: ReactNode }>(node)) return undefined;
  if (node.type === "h1") return node;
  return findHeading(node.props.children);
}

describe("hero heading", () => {
  it("separates its two lines with a space in the HTML text", () => {
    const h1 = findHeading(Hero());
    expect(h1).toBeDefined();
    expect(textOf(h1)).toBe(`${HERO_HEADLINE.join(" ")}.`);
  });
});
