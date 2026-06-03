import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionReveal } from "@/components/SectionReveal";
import { blogPosts } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Recipes & Blog | Sankeshwar Foods",
  description:
    "Explore Sankeshwar recipe ideas, traditional cooking knowledge, and editorial content around everyday Indian cooking."
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Recipes & Blog"
        title="Food knowledge with a warm editorial rhythm."
        description="A content layer for recipes, kitchen wisdom, and thoughtful everyday cooking guidance."
      />
      <SectionReveal className="content-section content-section--light">
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <article key={post.title} className="blog-card">
              <span>{post.category}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </SectionReveal>
    </>
  );
}
