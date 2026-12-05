import { describe, it, expect } from "vitest";
import { parseMarkdown, extractHeadings, extractAnchors } from "../../src/markdown-ast.js";

describe("explicit heading ids", () => {
  it("uses the id as the slug and drops it from the text", () => {
    const [h] = extractHeadings(parseMarkdown("## Title {#btam}\n"));
    expect(h.text).toBe("Title");
    expect(h.slug).toBe("btam");
    expect(h.aliases).toEqual(["title"]);
  });

  it("keeps duplicate counters advancing as on GitHub", () => {
    const hs = extractHeadings(parseMarkdown("## A {#x}\n\n## A\n"));
    expect(hs[1].slug).toBe("a-1");
  });

  it("leaves ordinary headings unchanged", () => {
    const [h] = extractHeadings(parseMarkdown("## Plain Heading\n"));
    expect(h).toMatchObject({ text: "Plain Heading", slug: "plain-heading", aliases: [] });
  });

  it("collects heading ids, aliases and HTML anchors", () => {
    const a = extractAnchors(parseMarkdown('## T {#id}\n\n<a name="n"></a>\n'));
    expect([...a].sort()).toEqual(["id", "n", "t"]);
  });
});
