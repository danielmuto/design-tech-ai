import { createFileRoute } from "@tanstack/react-router";
import proposal from "../proposals/gustavo.html?raw";

export const Route = createFileRoute("/proposta/gustavo")({
  server: {
    handlers: {
      GET: () => new Response(proposal, {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "X-Robots-Tag": "noindex, nofollow",
          "Cache-Control": "no-store",
        },
      }),
    },
  },
});
