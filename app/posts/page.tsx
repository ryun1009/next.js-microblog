import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "投稿一覧 | Next.js Blog",
  description: "すべての投稿を表示",
};

export default function Posts() {
    return (
        <div>
            <h1>Posts</h1>
        </div>
    )
}