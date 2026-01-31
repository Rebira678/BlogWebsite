"use client";

import { useState } from 'react';

const initialComments = [
    {
        id: 1,
        author: 'Alice Johnson',
        date: '2024-03-16',
        content: 'Great update! It is good to see the council moving forward with these plans.',
    },
    {
        id: 2,
        author: 'Bob Miller',
        date: '2024-03-17',
        content: 'I have some concerns about the timeline, but overall it looks positive.',
    },
];

export default function CommentSection() {
    const [comments, setComments] = useState(initialComments);
    const [newComment, setNewComment] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        const comment = {
            id: comments.length + 1,
            author: 'Guest User', // Simulating a logged-in user or guest
            date: new Date().toISOString().split('T')[0],
            content: newComment,
        };

        setComments([comment, ...comments]);
        setNewComment('');
    };

    return (
        <div className="mt-16 bg-white dark:bg-gray-900 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">Comments ({comments.length})</h3>

            {/* Comment Form */}
            <form onSubmit={handleSubmit} className="mb-10">
                <label htmlFor="comment" className="sr-only">Add a comment</label>
                <textarea
                    id="comment"
                    rows={3}
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-gray-800 dark:ring-gray-700 dark:text-white px-3"
                    placeholder="Share your thoughts..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                />
                <div className="mt-2 flex justify-end">
                    <button
                        type="submit"
                        className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                        Post Comment
                    </button>
                </div>
            </form>

            {/* Comment List */}
            <div className="space-y-8">
                {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-x-4">
                        <div className="h-10 w-10 flex-shrink-0 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold dark:bg-gray-700 dark:text-gray-300">
                            {comment.author.charAt(0)}
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-between">
                                <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">{comment.author}</h4>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{comment.date}</p>
                            </div>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{comment.content}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
