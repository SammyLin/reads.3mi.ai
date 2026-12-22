import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://reads.3mi.ai',
  // /_image 不對外提供；imageService 要設 custom，adapter 才不會蓋掉 endpoint。
  image: { endpoint: { route: '/_image', entrypoint: './src/disabled-image-endpoint.ts' } },
  adapter: cloudflare({
    imageService: 'custom',
    platformProxy: { enabled: true },
  }),
  integrations: [
    // sitemap 暫時關閉：等 D1 有資料後再開（routes 為空時 plugin crash）；需要時再重新安裝 @astrojs/sitemap
  ],
});