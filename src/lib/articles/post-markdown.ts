import type { Root } from "mdast";

const HEADING_ID = /\s*\{#([^}\s]+)\}\s*$/;

export function remarkHeadingId() {
  return (tree: Root) => {
    for (const node of tree.children) {
      if (node.type !== "heading") continue;

      const last = node.children.at(-1);
      if (!last || last.type !== "text") continue;

      const match = HEADING_ID.exec(last.value);
      if (!match) continue;

      last.value = last.value.slice(0, match.index).trimEnd();
      node.data = {
        ...node.data,
        hProperties: { ...(node.data?.hProperties ?? {}), id: match[1] },
      };
    }
  };
}
