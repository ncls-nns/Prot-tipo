import { useEffect, useRef } from "react";

export function HtmlPage({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    import("../lib/site-motion").then(({ initSite }) => {
      if (cancelled) return;
      dispose = initSite(el);
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return <div ref={ref} dangerouslySetInnerHTML={{ __html: html }} />;
}
