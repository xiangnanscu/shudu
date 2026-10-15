import { APP_HTML } from "./appHtml";
import { SudokuEngine, GridSize } from "./sudoku";
import { HintEngine } from "./hintEngine";

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    // Favicon handling
    if (url.pathname === "/favicon.ico") {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🧩</text></svg>`;
      return new Response(svg, {
        headers: {
          "Content-Type": "image/svg+xml",
          "Cache-Control": "public, max-age=86400",
        },
      });
    }

    // Optional API: /api/puzzle?size=4|6|9
    if (url.pathname === "/api/puzzle") {
      const sizeParam = parseInt(url.searchParams.get("size") || "4", 10);
      const size: GridSize = sizeParam === 6 ? 6 : sizeParam === 9 ? 9 : 4;
      const { puzzle, solution } = SudokuEngine.generatePuzzle(size);
      return new Response(JSON.stringify({ size, puzzle, solution }), {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    // Serve Single Page Application (HTML)
    return new Response(APP_HTML, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=300, stale-while-revalidate=86400",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin",
      },
    });
  },
};
