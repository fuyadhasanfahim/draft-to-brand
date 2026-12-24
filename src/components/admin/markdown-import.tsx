"use client";

import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import { IconFileText } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { parseCaseStudyMarkdown } from "@/lib/case-study-import";
import type { CaseStudyFormValues } from "@/lib/case-study-schema";

const sample = `---
title: From an offline shop to daily online orders
client: An Nisa's World
industry: Women's fashion
year: 2024
summary: Two sentences about what changed.
metrics:
  - +140% Page engagement
  - 3.2x Monthly DM inquiries
seo title: Fashion brand case study
seo description: How a fashion shop moved online.
---

## Where they started

## What we did

## Where they are now`;

export function MarkdownImport({
  onImport,
}: {
  onImport: (found: Partial<CaseStudyFormValues>) => void;
}) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "text/markdown": [".md", ".markdown"] },
    maxFiles: 1,
    maxSize: 1024 * 1024,
    onDropAccepted: async ([file]) =>
      onImport(parseCaseStudyMarkdown(await file.text())),
    onDropRejected: () => toast.error("Choose one .md file, up to 1 MB."),
  });

  return (
    <div className="glass-card flex flex-col gap-4 rounded-3xl p-6">
      <div
        {...getRootProps()}
        role="button"
        aria-label="Upload a markdown file to fill the form"
        className={cn(
          "flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-foreground/20 bg-surface p-5 transition-colors hover:border-primary/50",
          isDragActive && "border-primary bg-primary/5",
        )}
      >
        <input {...getInputProps()} />
        <IconFileText size={28} stroke={1.5} className="shrink-0 text-primary" />
        <div>
          <p className="text-sm font-medium">
            {isDragActive ? "Drop the file here" : "Fill this form from a .md file"}
          </p>
          <p className="mt-0.5 text-xs text-muted">
            Drop it here or click to choose. You can edit everything before you
            publish.
          </p>
        </div>
      </div>
      <details className="text-xs text-muted">
        <summary className="cursor-pointer">What the file should look like</summary>
        <p className="mt-3 max-w-2xl leading-5">
          Fields go between the two --- lines. Without them, the first heading
          becomes the title, the first paragraph becomes the summary, lines like
          &ldquo;Client: Name&rdquo; fill their field, and a &ldquo;Key
          numbers&rdquo; list becomes the numbers.
        </p>
        <pre className="mt-3 overflow-x-auto rounded-xl bg-foreground/5 p-4 font-mono leading-5 text-foreground">
          {sample}
        </pre>
      </details>
    </div>
  );
}
