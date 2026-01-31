import fs from 'fs';
import path from 'path';

const postsDirectory = path.join(process.cwd(), 'data');
const postsFile = path.join(postsDirectory, 'posts.json');

// Ensure data directory exists
if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true });
}

// Helper to read posts
function readPosts() {
    if (!fs.existsSync(postsFile)) {
        return [];
    }
    const fileContents = fs.readFileSync(postsFile, 'utf8');
    try {
        return JSON.parse(fileContents);
    } catch (e) {
        return [];
    }
}

// Helper to write posts
function writePosts(posts) {
    fs.writeFileSync(postsFile, JSON.stringify(posts, null, 2), 'utf8');
}

export function getAllPosts() {
    return readPosts();
}

export function getPostBySlug(slug) {
    const posts = readPosts();
    return posts.find((post) => post.slug === slug);
}

export function createPost(post) {
    const posts = readPosts();
    posts.unshift(post); // Add to beginning
    writePosts(posts);
    return post;
}

export function updatePost(slug, updatedPost) {
    const posts = readPosts();
    const index = posts.findIndex(p => p.slug === slug);
    if (index !== -1) {
        posts[index] = { ...posts[index], ...updatedPost };
        writePosts(posts);
        return posts[index];
    }
    return null;
}

export function deletePost(slug) {
    let posts = readPosts();
    posts = posts.filter(p => p.slug !== slug);
    writePosts(posts);
}
