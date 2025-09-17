"use client";
import React from "react";
import { SITE } from "../config/site";
export function Logo(){
  const [ok, setOk] = React.useState(true);
  return (
    <a href="/" className="flex items-center gap-2" aria-label={SITE.NAME}>
      {ok ? (
        <img src="/logo-wordmark.svg" alt={SITE.NAME} height={32} style={{height:32}} onError={()=>setOk(false)} />
      ) : (
        <span className="text-xl font-semibold">{SITE.NAME}</span>
      )}
    </a>
  );
}
