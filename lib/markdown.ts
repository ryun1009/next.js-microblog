import { remark } from "remark";
import remarkHtml from "remark-html";
import remarkGfm from "remark-gfm";

/**
 * マークダウンテキストをHTMLに変換
 */
export async function markdownToHtml(markdown: string): Promise<string> {
  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkHtml)
    .process(markdown);
  return processedContent.toString();
}

