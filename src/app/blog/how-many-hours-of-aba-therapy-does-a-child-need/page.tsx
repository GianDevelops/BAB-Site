import type { Metadata } from "next";
import BlogArticle from "@/components/BlogArticle";
import { articles } from "@/lib/articles";

const article = articles.find((a) => a.slug === "how-many-hours-of-aba-therapy-does-a-child-need")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  alternates: { canonical: `https://buildablocktherapy.com/blog/${article.slug}` },
};

export default function Page() {
  return <BlogArticle article={article} />;
}
