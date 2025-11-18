# マークダウン解析ライブラリ

このディレクトリには、マークダウンファイルを解析・処理するためのユーティリティ関数が含まれています。

## ファイル構成

- `posts.ts` - ブログ投稿の読み込みと処理
- `markdown.ts` - マークダウンから HTML への変換

## 使用方法

### すべての投稿のメタデータを取得

```typescript
import { getAllPostsMetadata } from "@/lib/posts";

const posts = getAllPostsMetadata();
// [
//   { id: "firstPost", title: "First Post", date: "2024年1月1日", description: "..." },
//   { id: "secondPost", title: "Second Post", date: "2024年1月5日", description: "..." },
//   ...
// ]
```

### すべての投稿 ID を取得

```typescript
import { getAllPostIds } from "@/lib/posts";

const ids = getAllPostIds();
// ["firstPost", "secondPost", "thirdPost", "fourthPost"]
```

### 特定の投稿データを取得

```typescript
import { getPostData } from "@/lib/posts";

const post = await getPostData("firstPost");
// {
//   id: "firstPost",
//   title: "First Post",
//   date: "2024年1月1日",
//   description: "...",
//   contentHtml: "<h1>First Post</h1>..."
// }
```

### マークダウンを HTML に変換

```typescript
import { markdownToHtml } from "@/lib/markdown";

const html = await markdownToHtml("# Hello\n\nThis is **bold**.");
// "<h1>Hello</h1>\n<p>This is <strong>bold</strong>.</p>"
```

## 型定義

### PostMetadata

```typescript
interface PostMetadata {
  id: string;
  title: string;
  date: string;
  description: string;
}
```

### Post

```typescript
interface Post extends PostMetadata {
  contentHtml: string;
}
```

## 機能

- ✅ フロントマターのパース（gray-matter）
- ✅ マークダウンから HTML への変換（remark）
- ✅ GitHub Flavored Markdown のサポート（remark-gfm）
- ✅ 投稿の日付順ソート
- ✅ TypeScript 型定義

## 注意事項

- `getPostData` は非同期関数です（`await`が必要）
- 投稿は日付の降順（新しい順）でソートされます
- `template.md` と `README.md` は自動的に除外されます
