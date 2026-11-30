"use client";

import * as React from "react";
import { Badge } from "@nphuonha/ui-kit";
import { Tiptap } from "@nphuonha/ui-kit/tiptap";

const INITIAL =
  "<p>Hello <strong>kit</strong> — try the toolbar, then flip the theme in the header.</p>";

function Demo() {
  const [html, setHtml] = React.useState(INITIAL);
  return (
    <div className="flex w-full flex-col gap-3">
      <Tiptap
        content={INITIAL}
        onChange={setHtml}
        placeholder="Write something…"
        ariaLabel="Demo editor"
      />
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">HTML output</span>
          <Badge>live</Badge>
        </div>
        <pre
          data-tiptap-output
          className="max-h-24 overflow-auto rounded-md bg-surface p-2 font-mono text-xs leading-5 text-muted-foreground"
        >
          {html}
        </pre>
      </div>
    </div>
  );
}

function ReadonlyDemo() {
  return (
    <Tiptap
      toolbar={false}
      editable={false}
      content="<h2>Read-only</h2><p>Same tokens, no editing — the editor inherits light and dark themes from the host.</p>"
      ariaLabel="Read-only editor"
    />
  );
}

export const demo = Demo;
export const examples = { "tiptap-read-only": ReadonlyDemo };
