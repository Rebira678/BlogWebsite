import Link from 'next/link';
import { Play } from 'lucide-react';

export default function PostCard({ post }) {
    return (
        <Link href={`/blog/${post.slug}`} className="group block">
            <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
                {/* Image Section */}
                <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-indigo-500 to-purple-600">
                    {post.imageUrl ? (
                        <img
                            src={post.imageUrl}
                            alt={post.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center">
                            <span className="text-6xl font-bold text-white/20">{post.title.charAt(0)}</span>
                        </div>
                    )}
                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-800 backdrop-blur-sm dark:bg-gray-900/90 dark:text-gray-200">
                            {post.category}
                        </span>
                    </div>
                    {/* Video Indicator */}
                    {post.videoUrl && (
                        <div className="absolute top-3 right-3">
                            <span className="inline-flex items-center gap-1 rounded-full bg-red-500 px-2 py-1 text-xs font-semibold text-white">
                                <Play className="w-3 h-3" fill="white" />
                                Video
                            </span>
                        </div>
                    )}
                </div>

                {/* Content Section */}
                <div className="flex flex-1 flex-col justify-between p-5">
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                            {post.title}
                        </h3>
                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                            {post.excerpt}
                        </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                                <span className="text-xs font-bold text-white">
                                    {post.author?.charAt(0) || 'A'}
                                </span>
                            </div>
                            <span className="text-xs text-gray-600 dark:text-gray-300 font-medium">{post.author}</span>
                        </div>
                        <time className="text-xs text-gray-400 dark:text-gray-500" dateTime={post.date}>
                            {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </time>
                    </div>
                </div>
            </article>
        </Link>
    );
}
