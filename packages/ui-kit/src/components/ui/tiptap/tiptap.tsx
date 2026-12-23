"use client";

import * as React from "react";
import type { Editor, Extensions } from "@tiptap/core";
import { Placeholder } from "@tiptap/extension-placeholder";
import { EditorContent, useEditor } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import {
  ArrowClockwiseIcon,
  ArrowCounterClockwiseIcon,
  CodeIcon,
  LinkIcon,
  ListBulletsIcon,
  ListNumbersIcon,
  QuotesIcon,
  TextBolderIcon,
  TextItalicIcon,
  TextStrikethroughIcon,
  TextUnderlineIcon,
} from "@phosphor-icons/react";
import { cn } from "../../../lib/utils";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarToggle,
} from "../toolbar";

export interface TiptapClassNames {
  /** Wrapper around the toolbar and editable region. */
  root?: string;
  /** Formatting toolbar. */
  toolbar?: string;
  /** ProseMirror editable region. */
  editor?: string;
}

export interface TiptapLabels {
  /** Accessible name for the formatting toolbar.
   * @default "Formatting"
   */
  toolbar?: string;
  /** Prompt shown when adding or editing a link.
   * @default "Link URL"
   */
  linkPrompt?: string;
  /** Accessible labels for the built-in toolbar actions. */
  bold?: string;
  italic?: string;
  underline?: string;
  strikethrough?: string;
  bulletList?: string;
  numberedList?: string;
  quote?: string;
  inlineCode?: string;
  link?: string;
  undo?: string;
  redo?: string;
}

type EditorActionKey =
  | "bold"
  | "italic"
  | "underline"
  | "strikethrough"
  | "bulletList"
  | "numberedList"
  | "quote"
  | "inlineCode"
  | "link"
  | "undo"
  | "redo";

type EditorAction = {
  id: EditorActionKey;
  label: string;
  icon: React.ComponentType<{ size?: number | string }>;
  run: (editor: Editor, labels?: TiptapLabels) => void;
  active?: (editor: Editor) => boolean;
};

const actions: EditorAction[] = [
  {
    id: "bold",
    label: "Bold",
    icon: TextBolderIcon,
    run: (editor) => editor.chain().focus().toggleBold().run(),
    active: (editor) => editor.isActive("bold"),
  },
  {
    id: "italic",
    label: "Italic",
    icon: TextItalicIcon,
    run: (editor) => editor.chain().focus().toggleItalic().run(),
    active: (editor) => editor.isActive("italic"),
  },
  {
    id: "underline",
    label: "Underline",
    icon: TextUnderlineIcon,
    run: (editor) => editor.chain().focus().toggleUnderline().run(),
    active: (editor) => editor.isActive("underline"),
  },
  {
    id: "strikethrough",
    label: "Strikethrough",
    icon: TextStrikethroughIcon,
    run: (editor) => editor.chain().focus().toggleStrike().run(),
    active: (editor) => editor.isActive("strike"),
  },
  {
    id: "bulletList",
    label: "Bullet list",
    icon: ListBulletsIcon,
    run: (editor) => editor.chain().focus().toggleBulletList().run(),
    active: (editor) => editor.isActive("bulletList"),
  },
  {
    id: "numberedList",
    label: "Numbered list",
    icon: ListNumbersIcon,
    run: (editor) => editor.chain().focus().toggleOrderedList().run(),
    active: (editor) => editor.isActive("orderedList"),
  },
  {
    id: "quote",
    label: "Quote",
    icon: QuotesIcon,
    run: (editor) => editor.chain().focus().toggleBlockquote().run(),
    active: (editor) => editor.isActive("blockquote"),
  },
  {
    id: "inlineCode",
    label: "Inline code",
    icon: CodeIcon,
    run: (editor) => editor.chain().focus().toggleCode().run(),
    active: (editor) => editor.isActive("code"),
  },
  {
    id: "link",
    label: "Link",
    icon: LinkIcon,
    run: (editor, labels) => {
      const href = window.prompt(labels?.linkPrompt ?? "Link URL");
      if (href) editor.chain().focus().setLink({ href }).run();
      else editor.chain().focus().unsetLink().run();
    },
    active: (editor) => editor.isActive("link"),
  },
  {
    id: "undo",
    label: "Undo",
    icon: ArrowCounterClockwiseIcon,
    run: (editor) => editor.chain().focus().undo().run(),
  },
  {
    id: "redo",
    label: "Redo",
    icon: ArrowClockwiseIcon,
    run: (editor) => editor.chain().focus().redo().run(),
  },
];

const actionGroups = [
  actions.slice(0, 4), // inline marks
  actions.slice(4, 9), // blocks + link
  actions.slice(9), // history
];

export interface TiptapProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "children"> {
  /** Initial editor content as HTML. Later changes do not reset the editor. */
  content?: string;
  /** Called with the editor HTML after each update. */
  onChange?: (html: string) => void;
  /** Text shown while the editor is empty.
   * @default "Write something…"
   */
  placeholder?: string;
  /** Makes the editor read-only.
   * @default false
   */
  editable?: boolean;
  /** Show the built-in formatting toolbar.
   * @default true
   */
  toolbar?: boolean;
  /** Extra Tiptap extensions appended after StarterKit and Placeholder. */
  extensions?: Extensions;
  /** Slot classes for the root, toolbar and editable region. */
  classNames?: TiptapClassNames;
  /** Localized labels for toolbar actions and the link prompt. */
  labels?: TiptapLabels;
  /** Accessible label for the editable region.
   * @default "Rich text editor"
   */
  ariaLabel?: string;
}

export const Tiptap = React.forwardRef<HTMLDivElement, TiptapProps>(function Tiptap(
  {
    content = "",
    onChange,
    placeholder = "Write something…",
    editable = true,
    toolbar = true,
    extensions,
    classNames,
    labels,
    ariaLabel = "Rich text editor",
    className,
    ...props
  },
  ref,
) {
  // SSR-safe: the editor is created in an effect, so server markup and the
  // first client render match. Tiptap DOM lives under the host's
  // [data-ui="kit"] scope and inherits its tokens for free.
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder }),
      ...(extensions ?? []),
    ],
    content,
    editable,
    editorProps: {
      attributes: {
        class: cn(
          "tiptap surface-inset min-h-44 w-full rounded-field bg-field px-4 py-3 text-sm leading-7 text-field-foreground outline-none transition-[background-color,box-shadow] duration-[var(--duration-ui)] ease-[var(--ease-out-ui)] hover:bg-field-hover focus-visible:bg-field focus-visible:ring-2 focus-visible:ring-ring/35 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          !editable && "cursor-default bg-surface text-muted-foreground hover:bg-surface",
          classNames?.editor,
        ),
        "aria-label": ariaLabel,
      },
    },
    onUpdate: ({ editor: instance }) => onChange?.(instance.getHTML()),
  });

  React.useEffect(() => {
    editor?.setEditable(editable);
  }, [editor, editable]);

  const renderAction = (action: EditorAction) => {
    const { id, label: defaultLabel, icon: Icon, run, active } = action;
    const label = labels?.[id] ?? defaultLabel;
    const isActive = Boolean(editor && active?.(editor));
    const shared = {
      type: "button" as const,
      "aria-label": label,
      disabled: !editor,
      onClick: () => {
        if (editor) run(editor, labels);
      },
      children: <Icon size={16} />,
    };
    return active ? (
      <ToolbarToggle key={label} {...shared} pressed={isActive} />
    ) : (
      <ToolbarButton key={label} {...shared} />
    );
  };

  return (
    <div
      ref={ref}
      className={cn("flex flex-col gap-2", classNames?.root, className)}
      {...props}
    >
      {toolbar && (
        <Toolbar
          aria-label={labels?.toolbar ?? "Formatting"}
          variant="surface"
          className={cn("w-full flex-wrap gap-1", classNames?.toolbar)}
        >
          {actionGroups.map((group, index) => (
            <React.Fragment key={index}>
              {index > 0 && (
                <span
                  role="separator"
                  aria-orientation="vertical"
                  className="mx-1 h-5 w-px shrink-0 bg-border"
                />
              )}
              <ToolbarGroup className="gap-0.5">{group.map(renderAction)}</ToolbarGroup>
            </React.Fragment>
          ))}
        </Toolbar>
      )}
      <EditorContent editor={editor} />
    </div>
  );
});
