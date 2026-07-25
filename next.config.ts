import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* ─── Görsel optimizasyonu — "yayına verince hızlı yüklensin" ───────────
     next/image tüm PNG/JPG'leri istekte AVIF→WebP'e çevirip cihaza göre
     yeniden boyutlandırır (2–4MB kaynaklar mobilde ~onda birine iner).
     · formats: önce AVIF (en küçük), yoksa WebP.
     · deviceSizes/imageSizes: telefon genişlikleri dahil kademeler.
     · minimumCacheTTL: optimize kareler 1 gün CDN'de kalır (tekrar üretilmez). */
  images: {
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 420, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24,
  },
  /* Statik varlıklar (reels mp4, posterler) için sıkıştırma açık. */
  compress: true,
  poweredByHeader: false,
};

export default nextConfig;
