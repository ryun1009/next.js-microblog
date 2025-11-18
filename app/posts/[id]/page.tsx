import Link from "next/link";
import type { Metadata } from "next";
import { getAllPostIds, getPostData } from "@/lib/posts";
import { notFound } from "next/navigation";

// 静的生成を強制
export const dynamic = 'force-static';

// 静的パスを生成
export function generateStaticParams() {
  const postIds = getAllPostIds();
  return postIds.map((id) => ({
    id: id,
  }));
}

// メタデータを生成
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = await getPostData(id);
  
  return {
    title: `${post.title} | Next.js Blog`,
    description: post.description,
  };
}

// 投稿ページ
export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  
  try {
    const post = await getPostData(id);
    
    return (
      <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
        <main className="mx-auto max-w-3xl px-6 py-16 sm:px-8">
          {/* ヘッダー */}
          <div className="mb-8">
            <Link
              href="/"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 transition-colors"
            >
              ← Back to home
            </Link>
          </div>

          {/* 投稿内容 */}
          <article className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 p-8 sm:p-12">
            <header className="mb-8">
              <h1 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50 mb-4">
                {post.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                <time>
                  {new Date(post.date + "T00:00:00").toLocaleDateString("ja-JP", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </div>
            </header>

            {/* マークダウンコンテンツ */}
            <div
              className="prose prose-zinc dark:prose-invert max-w-none
                prose-headings:font-bold prose-headings:tracking-tight
                prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
                prose-p:text-zinc-700 dark:prose-p:text-zinc-300
                prose-a:text-blue-600 dark:prose-a:text-blue-400
                prose-strong:text-zinc-900 dark:prose-strong:text-zinc-50
                prose-code:text-zinc-800 dark:prose-code:text-zinc-200
                prose-pre:bg-zinc-100 dark:prose-pre:bg-zinc-900
                prose-ul:text-zinc-700 dark:prose-ul:text-zinc-300
                prose-ol:text-zinc-700 dark:prose-ol:text-zinc-300"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />
          </article>

          {/* フッター */}
          <div className="mt-12 text-center">
            <Link
              href="/"
              className="inline-flex items-center text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 transition-colors"
            >
              ← Back to home
            </Link>
          </div>
        </main>
      </div>
    );
  } catch (error) {
    notFound();
  }
}

