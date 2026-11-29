import { getCollection } from 'astro:content';

// Published posts, newest first. Drafts are included only in local preview.
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => (import.meta.env.PROD ? !data.draft : true));
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
