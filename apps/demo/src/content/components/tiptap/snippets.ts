import type { ComponentSnippets } from "@/content/types";

export const snippets: ComponentSnippets = {
  "preview": `import { Tiptap } from "@nphuonha/ui-kit/tiptap";

export function Example() {
  return (
    <Tiptap
      content="<p>Hello <strong>kit</strong>!</p>"
      placeholder="Write something…"
      onChange={(html) => console.log(html)}
      ariaLabel="Demo editor"
    />
  );
}`,
  "usage": `<Tiptap content="<p>Hello</p>" onChange={(html) => save(html)} />`,
  "examples": {
    "tiptap-read-only": `import { Tiptap } from "@nphuonha/ui-kit/tiptap";

export function Example() {
  return (
    <Tiptap
      toolbar={false}
      editable={false}
      content="<h2>Read-only</h2><p>Inherits light and dark tokens.</p>"
      ariaLabel="Read-only editor"
    />
  );
}`
  },
};
