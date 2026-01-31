import { getAllPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Link from 'next/link';
import clsx from 'clsx';

export const metadata = {
    title: "Blog - VillageVoice",
    description: "Read the latest news, updates, and stories from our village.",
};

const categories = ['All', 'Politics', 'Village News', 'Local Events'];

export default async function BlogIndex({ searchParams }) {
    const resolvedParams = await searchParams;
    const category = resolvedParams?.category;
    const allPosts = getAllPosts();
    const posts = category
        ? allPosts.filter((post) => post.category === category)
        : allPosts;

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-950 dark:to-gray-900">
            <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
                {/* Header */}
                <div className="mx-auto max-w-2xl text-center mb-12">
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
                        Latest News & Articles
                    </h1>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                        Everything you need to know about what's happening in our community.
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {categories.map((cat) => (
                        <Link
                            key={cat}
                            href={cat === 'All' ? '/blog' : `/blog?category=${encodeURIComponent(cat)}`}
                            className={clsx(
                                "rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200",
                                (cat === 'All' && !category) || category === cat
                                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                                    : "bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50 hover:ring-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:ring-gray-700 dark:hover:bg-gray-700"
                            )}
                        >
                            {cat}
                        </Link>
                    ))}
                </div>

                {/* Posts Grid */}
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.length > 0 ? (
                        posts.map((post) => (
                            <PostCard key={post.slug} post={post} />
                        ))
                    ) : (
                        <div className="col-span-3 text-center py-16">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                                <span className="text-2xl">📭</span>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">No posts found</h3>
                            <p className="text-gray-500 dark:text-gray-400 mt-2">Try selecting a different category.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
