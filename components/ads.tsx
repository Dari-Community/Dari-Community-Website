"use client";

import { useEffect, useRef, useState } from "react";

const NATIVE_ID = "7c4a9ff8f685612326cd3989e4c683a4";

function bannerDoc(key: string, w: number, h: number) {
  return `<!doctype html><html><head><style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}</style></head><body><script>atOptions={'key':'${key}','format':'iframe','height':${h},'width':${w},'params':{}};<\/script><script data-cfasync="false" src="https://bauval.org/22/${key}"><\/script></body></html>`;
}

export function NativeAd() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host || host.dataset.loaded) return;
    host.dataset.loaded = "1";
    const s = document.createElement("script");
    s.async = true;
    s.setAttribute("data-cfasync", "false");
    s.src = `https://bauval.org/21/${NATIVE_ID}`;
    host.appendChild(s);
  }, []);
  return (
    <section dir="ltr" className="mx-auto w-full max-w-5xl px-4 py-8">
      <div ref={ref}>
        <div id={`container-${NATIVE_ID}`} />
      </div>
    </section>
  );
}

export function BannerAd() {
  const [wide, setWide] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 760px)");
    setWide(mq.matches);
  }, []);
  if (wide === null) return null;
  const [key, w, h] = wide
    ? ["e90691ad8bff6ae1c86878af15d97035", 728, 90]
    : ["1b6684a8c031e387fe88b62e34782a85", 300, 250];
  return (
    <div className="flex w-full justify-center py-6">
      <iframe
        title="Advertisement"
        srcDoc={bannerDoc(key as string, w as number, h as number)}
        width={w}
        height={h}
        style={{ border: 0, overflow: "hidden", maxWidth: "100%" }}
        scrolling="no"
        loading="lazy"
      />
    </div>
  );
}
