/**
 * マークダウン解析ライブラリの使用例
 * 
 * このファイルは使用例を示すためのものです。
 * 実際のプロジェクトでは、このファイルは削除しても問題ありません。
 */

import { getAllPostsMetadata, getAllPostIds, getPostData } from "./posts";
import { markdownToHtml } from "./markdown";

// 例1: すべての投稿のメタデータを取得
export async function exampleGetAllPosts() {
  const posts = getAllPostsMetadata();
  console.log("すべての投稿:", posts);
  return posts;
}

// 例2: すべての投稿IDを取得
export function exampleGetAllPostIds() {
  const ids = getAllPostIds();
  console.log("すべての投稿ID:", ids);
  return ids;
}

// 例3: 特定の投稿データを取得
export async function exampleGetPost() {
  const post = await getPostData("firstPost");
  console.log("投稿データ:", post);
  return post;
}

// 例4: マークダウンをHTMLに変換
export async function exampleMarkdownToHtml() {
  const markdown = "# Hello\n\nThis is **bold** text.";
  const html = await markdownToHtml(markdown);
  console.log("変換されたHTML:", html);
  return html;
}

