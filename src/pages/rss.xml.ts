import rss from "@astrojs/rss";
import { metaData } from "../config";
import { getPosts, serializePost } from "../lib/agentContent";

export async function GET() {
  const posts = (await getPosts()).map(serializePost);
  return rss({
    title: `${metaData.name}’s blog`,
    description: "Posts about AI agents, TypeScript, macOS, and open source.",
    site: metaData.baseUrl,
    items: posts.map((post) => ({
      title: post.title,
      description: post.excerpt,
      link: post.url,
      pubDate: new Date(post.published),
      categories: post.tags,
    })),
    customData: "<language>en</language>",
  });
}
