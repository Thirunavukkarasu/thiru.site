import { createClient } from "@vercel/kv";

// The view store is optional: if it is unset or unreachable, hide the count
// instead of slowing or failing the page. Keep-or-drop decision: issue #5.
const url = process.env.KV_REST_API_URL;
const token = process.env.KV_REST_API_TOKEN;
const kv = url && token ? createClient({ url, token, retry: false }) : null;

export async function incrementViews(slug: string) {
  try {
    await kv?.incr(slug);
  } catch {}
}

export default async function ViewCounter({ slug }: { slug: string }) {
  let views: number | null = null;
  try {
    views = (await kv?.get<number>(slug)) ?? null;
  } catch {}

  if (views == null) return null;

  return <p>{Intl.NumberFormat("en-us").format(views)} views</p>;
}
