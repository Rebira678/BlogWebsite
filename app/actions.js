'use server';

import { createPost, updatePost, deletePost } from '@/lib/posts';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export async function loginAction(prevState, formData) {
    const username = formData.get('username');
    const password = formData.get('password');

    // Hardcoded credentials for Demo
    if (username === 'admin' && password === 'password123') {
        (await cookies()).set('auth_token', 'secure-admin-token-123', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7, // 1 week
            path: '/',
        });
        redirect('/admin');
    } else {
        return { message: 'Invalid username or password' };
    }
}

export async function logoutAction() {
    (await cookies()).delete('auth_token');
    redirect('/');
}

export async function addPostAction(formData) {
    const title = formData.get('title');
    const category = formData.get('category');
    const author = formData.get('author');
    const excerpt = formData.get('excerpt');
    const content = formData.get('content');
    const videoUrl = formData.get('videoUrl');
    const imageUrl = formData.get('imageUrl');

    // Generate simple slug
    const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

    const newPost = {
        slug,
        title,
        category,
        date: new Date().toISOString().split('T')[0],
        author,
        excerpt,
        content,
        videoUrl,
        imageUrl,
    };

    createPost(newPost);
    revalidatePath('/');
    revalidatePath('/blog');
    revalidatePath('/admin');
    redirect('/admin');
}

export async function editPostAction(slug, formData) {
    const title = formData.get('title');
    const category = formData.get('category');
    const author = formData.get('author');
    const excerpt = formData.get('excerpt');
    const content = formData.get('content');
    const videoUrl = formData.get('videoUrl');
    const imageUrl = formData.get('imageUrl');

    const updatedPost = {
        title,
        category,
        author,
        excerpt,
        content,
        videoUrl,
        imageUrl,
    };

    updatePost(slug, updatedPost);
    revalidatePath('/');
    revalidatePath('/blog');
    revalidatePath(`/blog/${slug}`);
    revalidatePath('/admin');
    redirect('/admin');
}

export async function deletePostAction(slug) {
    deletePost(slug);
    revalidatePath('/');
    revalidatePath('/blog');
    revalidatePath('/admin');
}
