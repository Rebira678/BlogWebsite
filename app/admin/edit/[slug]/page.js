
import PostEditor from '@/components/PostEditor';
import { editPostAction } from '@/app/actions';
import { getPostBySlug } from '@/lib/posts';
import { notFound } from 'next/navigation';

export const metadata = {
    title: "Edit Post - Admin",
};

export default function EditPostPage({ params }) {
    const post = getPostBySlug(params.slug);

    if (!post) {
        notFound();
    }

    const updateAction = editPostAction.bind(null, params.slug);

    return (
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Post</h1>
            </div>
            <PostEditor post={post} action={updateAction} />
        </div>
    );
}
