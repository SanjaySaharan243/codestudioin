// Client-side PDF text extraction using pdfjs-dist
import * as pdfjsLib from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export async function extractTextFromFile(file: File): Promise<string> {
  if (file.size > 10 * 1024 * 1024) throw new Error("Resume must be smaller than 10 MB.");
  const ext = file.name.split(".").pop()?.toLowerCase();

  if (ext === "txt") {
    return (await file.text()).trim();
  }

  if (ext === "pdf") {
    const buf = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: buf, useWorkerFetch: false });
    const pdf = await loadingTask.promise;
    try {
      const pages: string[] = [];
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        let line = "";
        const lines: string[] = [];
        for (const item of content.items) {
          if (!("str" in item)) continue;
          line += item.str + " ";
          if (item.hasEOL) { lines.push(line.trim()); line = ""; }
        }
        if (line.trim()) lines.push(line.trim());
        pages.push(lines.join("\n"));
      }
      return pages.join("\n\n").trim();
    } finally {
      await loadingTask.destroy();
    }
  }
  if (ext === "docx") {
    const mammoth = await import("mammoth/mammoth.browser");
    const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
    return result.value.trim();
  }
  throw new Error("Please upload a PDF, DOCX or TXT file. Save older DOC files as DOCX first.");
}
