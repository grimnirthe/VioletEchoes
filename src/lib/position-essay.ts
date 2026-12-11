/** Long-form Position essay. Not the what/how/why explainer shape. */

export type EssayBlock =
  | { kind: "h"; level: 2 | 3 | 4; text: string }
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "quote"; paragraphs: string[] }
  | { kind: "hr" };

export type PositionEssay = {
  title: string;
  subtitle: string;
  banner: string[];
  body: EssayBlock[];
};

function parseBlocks(lines: string[]): EssayBlock[] {
  const blocks: EssayBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i] ?? "";
    if (!line.trim()) {
      i++;
      continue;
    }

    if (line.trim() === "---") {
      blocks.push({ kind: "hr" });
      i++;
      continue;
    }

    if (line.startsWith(">")) {
      const paragraphs: string[] = [];
      let buf: string[] = [];
      const flush = () => {
        const text = buf.join(" ").trim();
        if (text) paragraphs.push(text);
        buf = [];
      };
      while (i < lines.length && (lines[i] ?? "").startsWith(">")) {
        const content = (lines[i] ?? "").replace(/^>\s?/, "");
        if (!content.trim()) flush();
        else buf.push(content.trim());
        i++;
      }
      flush();
      blocks.push({ kind: "quote", paragraphs });
      continue;
    }

    const heading = /^(#{2,4})\s+(.+)$/.exec(line);
    if (heading) {
      const level = heading[1].length as 2 | 3 | 4;
      blocks.push({ kind: "h", level, text: heading[2].trim() });
      i++;
      continue;
    }

    if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      const kind = /^\d+\.\s+/.test(line) ? "ol" : "ul";
      const list = takeList(lines, i, kind);
      blocks.push({ kind, items: list.items });
      i = list.next;
      continue;
    }

    const buf = [line.trim()];
    i++;
    while (i < lines.length) {
      const next = lines[i] ?? "";
      if (
        !next.trim() ||
        next.startsWith(">") ||
        next.startsWith("#") ||
        /^[-*]\s+/.test(next) ||
        /^\d+\.\s+/.test(next) ||
        next.trim() === "---"
      ) {
        break;
      }
      buf.push(next.trim());
      i++;
    }
    blocks.push({ kind: "p", text: buf.join(" ") });
  }

  return blocks;
}

/** Blank lines between items stay in the same list. A paragraph ends it. */
function takeList(
  lines: string[],
  start: number,
  kind: "ul" | "ol",
): { items: string[]; next: number } {
  const itemRe = kind === "ol" ? /^\d+\.\s+/ : /^[-*]\s+/;
  const items: string[] = [];
  let i = start;
  while (i < lines.length) {
    const line = lines[i] ?? "";
    if (itemRe.test(line)) {
      items.push(line.replace(itemRe, "").trim());
      i++;
      continue;
    }
    if (!line.trim()) {
      let j = i;
      while (j < lines.length && !(lines[j] ?? "").trim()) j++;
      if (itemRe.test(lines[j] ?? "")) {
        i = j;
        continue;
      }
    }
    break;
  }
  return { items, next: i };
}

export function parsePositionEssay(source: string): PositionEssay {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  let i = 0;
  while (i < lines.length && !(lines[i] ?? "").trim()) i++;

  const titleLine = lines[i] ?? "";
  if (!titleLine.startsWith("# ")) {
    throw new Error("Position essay is missing its H1.");
  }
  const title = titleLine.slice(2).trim();
  i++;

  while (i < lines.length && !(lines[i] ?? "").trim()) i++;
  const subtitleLine = (lines[i] ?? "").trim();
  const subtitleMatch = /^\*([^*]+)\*$/.exec(subtitleLine);
  if (!subtitleMatch) {
    throw new Error("Position essay is missing its subtitle.");
  }
  const subtitle = subtitleMatch[1];
  i++;

  const blocks = parseBlocks(lines.slice(i));
  const bannerBlock = blocks[0];
  if (!bannerBlock || bannerBlock.kind !== "quote" || bannerBlock.paragraphs.length === 0) {
    throw new Error("Position essay is missing its banner.");
  }

  return {
    title,
    subtitle,
    banner: bannerBlock.paragraphs,
    body: blocks.slice(1),
  };
}
