import type { APIRoute } from 'astro';

// 本站不用 Astro 圖片最佳化。取代 adapter 內建的 /_image，固定回 404。
export const prerender = false;
export const ALL: APIRoute = () => new Response(null, { status: 404 });
