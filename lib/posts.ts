import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";
import remarkGfm from "remark-gfm";

const postsDirectory = path.join(process.cwd(), "content/posts");

export interface PostMetadata {
  id: string;
  title: string;
  date: string;
  description: string;
}

export interface Post extends PostMetadata {
  contentHtml: string;
}

/**
 * すべての投稿のメタデータを取得
 */
export function getAllPostsMetadata(): PostMetadata[] {
  // content/posts ディレクトリ内のすべてのマークダウンファイルを取得
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith(".md") && fileName !== "template.md" && fileName !== "README.md")
    .map((fileName) => {
      // ファイル名から .md を削除してIDを取得
      const id = fileName.replace(/\.md$/, "");

      // マークダウンファイルを読み込む
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");

      // フロントマターをパース
      const matterResult = matter(fileContents);

      return {
        id,
        ...(matterResult.data as { title: string; date: string; description: string }),
      };
    });

  // 日付でソート（新しい順）
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

/**
 * すべての投稿IDを取得
 */
export function getAllPostIds(): string[] {
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames
    .filter((fileName) => fileName.endsWith(".md") && fileName !== "template.md" && fileName !== "README.md")
    .map((fileName) => fileName.replace(/\.md$/, ""));
}

/**
 * 指定されたIDの投稿データを取得
 */
export async function getPostData(id: string): Promise<Post> {
  const fullPath = path.join(postsDirectory, `${id}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");

  // フロントマターをパース
  const matterResult = matter(fileContents);

  // マークダウンをHTMLに変換
  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkHtml)
    .process(matterResult.content);
  const contentHtml = processedContent.toString();

  return {
    id,
    contentHtml,
    ...(matterResult.data as { title: string; date: string; description: string }),
  };
}

