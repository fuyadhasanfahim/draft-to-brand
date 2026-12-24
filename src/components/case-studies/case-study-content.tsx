import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

// Each renderer destructures `node` purely to keep react-markdown's hast node
// from being spread onto a real DOM element.
/* eslint-disable @typescript-eslint/no-unused-vars */
const heading =
  "mt-14 mb-4 font-heading text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-balance first:mt-0 md:text-[2.5rem]";

const markdownComponents: Components = {
  h1: ({ node, ...props }) => <h2 className={heading} {...props} />,
  h2: ({ node, ...props }) => <h2 className={heading} {...props} />,
  h3: ({ node, ...props }) => (
    <h3
      className="mt-10 mb-3 font-heading text-2xl font-bold tracking-[-0.02em]"
      {...props}
    />
  ),
  p: ({ node, ...props }) => <p className="my-5" {...props} />,
  a: ({ node, ...props }) => (
    <a
      className="font-semibold text-[color:var(--color-primary-text)] underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),
  ul: ({ node, ...props }) => (
    <ul className="my-5 list-disc space-y-2 pl-6 marker:text-primary" {...props} />
  ),
  ol: ({ node, ...props }) => (
    <ol className="my-5 list-decimal space-y-2 pl-6 marker:font-semibold" {...props} />
  ),
  blockquote: ({ node, ...props }) => (
    <blockquote
      className="my-10 font-heading text-2xl leading-[1.25] font-bold tracking-[-0.02em] md:text-3xl [&>p]:my-0"
      {...props}
    />
  ),
  pre: ({ node, ...props }) => (
    <pre
      className="my-6 overflow-x-auto rounded-2xl bg-foreground/5 p-4 font-mono text-sm [&>code]:bg-transparent [&>code]:p-0"
      {...props}
    />
  ),
  code: ({ node, ...props }) => (
    <code
      className="rounded bg-foreground/5 px-1.5 py-0.5 font-mono text-[0.9em]"
      {...props}
    />
  ),
  hr: () => <hr className="my-12 border-dashed border-foreground/25" />,
  img: ({ node, ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="my-8 w-full rounded-[20px]"
      loading="lazy"
      {...props}
      alt={props.alt ?? ""}
    />
  ),
  table: ({ node, ...props }) => (
    <div className="my-8 overflow-x-auto">
      <table className="w-full border-collapse text-base" {...props} />
    </div>
  ),
  th: ({ node, ...props }) => (
    <th
      className="border-b-2 border-foreground/80 px-3 py-3 text-left font-semibold first:pl-0"
      {...props}
    />
  ),
  td: ({ node, ...props }) => (
    <td className="border-b border-foreground/12 px-3 py-3 first:pl-0" {...props} />
  ),
};
/* eslint-enable @typescript-eslint/no-unused-vars */

export function CaseStudyContent({ content }: { content: string }) {
  return (
    <div className="text-lg leading-8 text-foreground/85">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
