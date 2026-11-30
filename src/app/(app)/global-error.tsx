"use client";

import "../styles/globals.css";
import ErrorPage from "./error";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="pt-BR">
      <body><main><ErrorPage error={error} reset={reset} /></main></body>
    </html>
  );
}
