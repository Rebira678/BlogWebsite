"use client";

import { useState } from 'react';

export default function PostEditor({ post, action }) {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        setIsSubmitting(true);
        // Action will handle the redirect, but we want to show loading state
    };

    const isEdit = !!post;

    return (
        <form action={action} onSubmit={handleSubmit} className="space-y-8 divide-y divide-gray-200 bg-white p-8 rounded-lg shadow dark:bg-gray-900 dark:divide-gray-700">
            <div className="space-y-8 divide-y divide-gray-200 dark:divide-gray-700">
                <div>
                    <div>
                        <h3 className="text-base font-semibold leading-6 text-gray-900 dark:text-white">
                            {isEdit ? 'Edit Post' : 'Create New Post'}
                        </h3>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Fill in the details below to {isEdit ? 'update the' : 'publish a new'} blog post.
                        </p>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                        <div className="sm:col-span-4">
                            <label htmlFor="title" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-200">
                                Title
                            </label>
                            <div className="mt-2">
                                <input
                                    type="text"
                                    name="title"
                                    id="title"
                                    required
                                    defaultValue={post?.title}
                                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-gray-800 dark:ring-gray-700 dark:text-white px-3"
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-3">
                            <label htmlFor="category" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-200">
                                Category
                            </label>
                            <div className="mt-2">
                                <select
                                    id="category"
                                    name="category"
                                    defaultValue={post?.category || 'Village News'}
                                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6 dark:bg-gray-800 dark:ring-gray-700 dark:text-white px-3"
                                >
                                    <option>Politics</option>
                                    <option>Village News</option>
                                    <option>Local Events</option>
                                </select>
                            </div>
                        </div>

                        <div className="sm:col-span-3">
                            <label htmlFor="author" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-200">
                                Author
                            </label>
                            <div className="mt-2">
                                <input
                                    type="text"
                                    name="author"
                                    id="author"
                                    required
                                    defaultValue={post?.author}
                                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-gray-800 dark:ring-gray-700 dark:text-white px-3"
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-6">
                            <label htmlFor="videoUrl" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-200">
                                Video URL (Vlog) <span className="text-gray-500 font-normal">- Optional</span>
                            </label>
                            <div className="mt-2">
                                <input
                                    type="url"
                                    name="videoUrl"
                                    id="videoUrl"
                                    placeholder="https://youtube.com/..."
                                    defaultValue={post?.videoUrl}
                                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-gray-800 dark:ring-gray-700 dark:text-white px-3"
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-6">
                            <label htmlFor="imageUrl" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-200">
                                Cover Image URL <span className="text-gray-500 font-normal">- Optional</span>
                            </label>
                            <div className="mt-2">
                                <input
                                    type="url"
                                    name="imageUrl"
                                    id="imageUrl"
                                    placeholder="https://example.com/image.jpg"
                                    defaultValue={post?.imageUrl}
                                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-gray-800 dark:ring-gray-700 dark:text-white px-3"
                                />
                            </div>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Image displayed on the post card.</p>
                        </div>

                        <div className="sm:col-span-6">
                            <label htmlFor="excerpt" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-200">
                                Short Excerpt
                            </label>
                            <div className="mt-2">
                                <textarea
                                    id="excerpt"
                                    name="excerpt"
                                    rows={2}
                                    required
                                    defaultValue={post?.excerpt}
                                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-gray-800 dark:ring-gray-700 dark:text-white px-3"
                                />
                            </div>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Brief summary displayed on the card.</p>
                        </div>

                        <div className="sm:col-span-6">
                            <label htmlFor="content" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-200">
                                Content
                            </label>
                            <div className="mt-2">
                                <textarea
                                    id="content"
                                    name="content"
                                    rows={10}
                                    required
                                    defaultValue={post?.content}
                                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-gray-800 dark:ring-gray-700 dark:text-white px-3 font-mono"
                                />
                            </div>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Main content of the blog post.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="pt-5">
                <div className="flex justify-end gap-x-3">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50"
                    >
                        {isSubmitting ? 'Saving...' : 'Save Post'}
                    </button>
                </div>
            </div>
        </form>
    );
}
