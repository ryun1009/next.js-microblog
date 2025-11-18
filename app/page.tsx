import Link from "next/link";
import type { Metadata } from "next";

import { getAllPostsMetadata } from "@/lib/posts";

export const metadata: Metadata = {
  title: "ホーム | Next.js Blog",
  description: "Next.jsマイクロブログのホームページ",
};

// 静的生成を強制（Next.js 12のgetStaticPropsと同じ動作を保証）
export const dynamic = 'force-static';

// App Routerでは、Server Component内で直接データを取得（getStaticPropsの代替）
export default function Home() {
  // Next.js 12のgetStaticPropsと同じ機能：ビルド時にデータを取得
  const allPostsData = getAllPostsMetadata();
  console.log(allPostsData);
  
  // getStaticPropsのprops.allPostsDataと同じように使用
  const posts = allPostsData;
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto max-w-3xl px-6 py-16 sm:px-8">
        {/* ヘッダーセクション */}
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-black dark:text-zinc-50 sm:text-6xl">
            Next.js Blog
          </h1>
          <p className="mx-auto max-w-2xl text-xl leading-8 text-zinc-600 dark:text-zinc-400">
            Next.jsで作られたマイクロブログです。最新の投稿をお楽しみください。
          </p>
        </div>

        {/* 投稿一覧 */}
        <div className="space-y-8">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50">
            最新の投稿
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/posts/${post.id}`}
                className="group block rounded-lg border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
              >
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-black transition-colors group-hover:text-zinc-600 dark:text-zinc-50 dark:group-hover:text-zinc-300">
                    {post.title}
                  </h3>
                  <time className="text-sm text-zinc-500 dark:text-zinc-400">
                    {new Date(post.date + "T00:00:00").toLocaleDateString("ja-JP", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400">
                  {post.description}
                </p>
                <div className="mt-4 text-sm font-medium text-zinc-900 transition-colors group-hover:text-zinc-600 dark:text-zinc-50 dark:group-hover:text-zinc-300">
                  続きを読む →
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* フッター */}
        <div className="mt-16 border-t border-zinc-200 pt-8 text-center dark:border-zinc-800">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            © 2024 Next.js Blog. All rights reserved.
          </p>
        </div>
      </main>
    </div>
  );
}
