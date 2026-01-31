import { getPostBySlug } from '@/lib/posts';
import CommentSection from '@/components/CommentSection';
import { notFound } from 'next/navigation';
import { Twitter, Facebook, Linkedin, Share2, ArrowLeft, Play } from 'lucide-react';
import Link from 'next/link';

export async function generateMetadata({ params }) {
    const resolvedParams = await params;
    const post = getPostBySlug(resolvedParams.slug);
    if (!post) return { title: 'Post Not Found' };
    return {
        title: `${post.title} - VillageVoice`,
        description: post.excerpt,
    };
}

// Helper to extract YouTube video ID
function getYouTubeId(url) {
    if (!url) return null;
    const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    return match ? match[1] : null;
}

export default async function BlogPost({ params }) {
    const resolvedParams = await params;
    const post = getPostBySlug(resolvedParams.slug);

    if (!post) {
        notFound();
    }

    const youtubeId = getYouTubeId(post.videoUrl);

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-950 dark:to-gray-900">
            {/* Back Button */}
            <div className="mx-auto max-w-4xl px-6 pt-8">
                <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Blog
                </Link>
            </div>

            <article className="mx-auto max-w-4xl px-6 py-12">
                {/* Header */}
                <header className="text-center mb-12">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <span className="inline-flex items-center rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-semibold text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                            {post.category}
                        </span>
                        {post.videoUrl && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1.5 text-sm font-semibold text-red-600 dark:bg-red-400/10 dark:text-red-400">
                                <Play className="w-3 h-3" fill="currentColor" />
                                Video
                            </span>
                        )}
                    </div>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
                        {post.title}
                    </h1>
                    <div className="mt-6 flex items-center justify-center gap-4">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                                <span className="text-sm font-bold text-white">{post.author?.charAt(0)}</span>
                            </div>
                            <div className="text-left">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{post.author}</p>
                                <time className="text-sm text-gray-500 dark:text-gray-400" dateTime={post.date}>
                                    {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                </time>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Featured Image */}
                {post.imageUrl && (
                    <div className="relative overflow-hidden rounded-2xl mb-12 aspect-video bg-gray-100 dark:bg-gray-800">
                        <img
                            src={post.imageUrl}
                            alt={post.title}
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                {/* Video Embed */}
                {youtubeId && (
                    <div className="relative overflow-hidden rounded-2xl mb-12 aspect-video bg-gray-900">
                        <iframe
                            className="w-full h-full"
                            src={`https://www.youtube.com/embed/${youtubeId}`}
                            title={post.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                )}

                {/* Content */}
                <div className="prose prose-lg dark:prose-invert max-w-none">
                    <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                        {post.excerpt}
                    </p>

                    <div className="mt-8 text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                        {post.content}
                    </div>
                </div>

                {/* Share Section */}
                <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                            <Share2 className="w-4 h-4" />
                            Share this article
                        </h3>
                        <div className="flex gap-3">
                            <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-gray-100 hover:bg-blue-500 hover:text-white text-gray-600 dark:bg-gray-800 dark:hover:bg-blue-500 dark:text-gray-300 transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href={`https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white text-gray-600 dark:bg-gray-800 dark:hover:bg-blue-600 dark:text-gray-300 transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href={`https://www.linkedin.com/shareArticle?mini=true&title=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-gray-100 hover:bg-blue-700 hover:text-white text-gray-600 dark:bg-gray-800 dark:hover:bg-blue-700 dark:text-gray-300 transition-all">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Comments */}
                <CommentSection />
            </article>
        </div>
    );
}
