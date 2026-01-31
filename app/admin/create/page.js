
import PostEditor from '@/components/PostEditor';
import { addPostAction } from '@/app/actions';

export const metadata = {
    title: "Create Post - Admin",
};

export default function CreatePostPage() {
    return (
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create New Post</h1>
            </div>
            <PostEditor action={addPostAction} />
        </div>
    );
}
