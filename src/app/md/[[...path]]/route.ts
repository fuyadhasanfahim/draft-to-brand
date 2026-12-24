import { pageMarkdown } from "@/lib/markdown";
import { siteConfig } from "@/lib/site";

// Same as the case study pages: built on the first visit, refreshed every minute
export const revalidate = 60;
export function generateStaticParams() {
  return [];
}

type Context = { params: Promise<{ path?: string[] }> };

export async function GET(_request: Request, { params }: Context) {
  const path = (await params).path?.join("/") ?? "";
  const markdown = await pageMarkdown(path);

  return new Response(
    markdown ?? `# Page not found\n\nStart from ${siteConfig.url}/llms.txt\n`,
    {
      status: markdown ? 200 : 404,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept",
        // Search engines should list the page itself, not its Markdown copy
        ...(markdown && {
          Link: `<${siteConfig.url}/${path}>; rel="canonical"`,
        }),
      },
    },
  );
}
