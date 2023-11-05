import React from "react";
import { CourseSummary } from "@/types/course-summary.interface";
import { BlogPostCard } from "./blog-post-card";
import { BlogPostSummary } from "@/types/blog-post-summary.interface";

type BlogPostCardListProps = {
  posts: BlogPostSummary[];
};

export const BlogPostCardList: React.FC<BlogPostCardListProps> = async ({
  posts,
}) => {
  return (
    <div className="flex gap-x-6 gap-y-20 mt-10 flex-wrap">
      {posts?.map((post) => (
        <BlogPostCard key={`course-${post.slug}`} {...post} />
      ))}
    </div>
  );
};
