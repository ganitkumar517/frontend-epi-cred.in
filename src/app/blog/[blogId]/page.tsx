import React from "react";
import { Metadata } from "next";
import ViewBlog from "./ViewBlog";
import ViewBlogMobile from "./ViewBlogMobile";
import Middleware from "./Middleware";

interface BlogPostPageProps {
    params: { blogId: string }; // Align with route [blogId]
}

// Type for API response
interface Blog {
    slug_url: string;
    title: string;
    metaData: string;
    thumbnail_url?: string;
}

interface BlogApiResponse {
    data: Blog[];
}


export async function generateStaticParams(): Promise<string[]> {
    try {
        const response = await fetch(
            "https://api.epicred.in/api/v1/blog/get-all-blogs",
            {
                method: "GET",
                cache: "force-cache", // Optimize for SSG
            }
        );
        if (!response.ok) {
            throw new Error(`Failed to fetch blogs: ${response.status} ${response.statusText}`);
        }
        const { data }: BlogApiResponse = await response.json();
        return data.map(({ slug_url }) => slug_url);
    } catch (error) {
        console.error("Error in generateStaticParams:", error);
        return [];
    }
}

export async function generateMetadata({
    params: { blogId },
}: BlogPostPageProps): Promise<Metadata> {
    try {
        const response = await fetch(
            "https://api.epicred.in/api/v1/blog/get-blog-id",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json", // Required for JSON body
                },
                body: JSON.stringify({ blogSlug: blogId }),
            }
        );
        if (!response.ok) {
            throw new Error(
                `Failed to fetch blog metadata: ${response.status} ${response.statusText}`
            );
        }
        const { data } = await response.json();

        // Extract the first image URL after the H1 tag from the blog content

        return {
            title: data.metaTitle,
            description: data.metaDescription,
            openGraph: {
                title: data.metaTitle,
                description: data.metaDescription,
                images: [{ url: data.thumbnail_url }],
                type: "article",
                url: `https://epicred.in/blog/${data.slug_url}`, // Replace with your actual URL structure
                siteName: "EpiCred",
            },
            alternates: {
                canonical: `https://epicred.in/blog/${data.slug_url}`,
            },
        };
    } catch (error) {
        console.error(`Error in generateMetadata for blogId ${blogId}:`, error);
        return {
            title: "Blog Post",
            description: "An error occurred while loading this blog post",
        };
    }
}

export default function Page({ params: { blogId } }: BlogPostPageProps) {
    return (
        <div>
            <Middleware />
        </div>
    );
}