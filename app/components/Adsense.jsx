"use client";
import React from "react";
import { SITE } from "../config/site";
export function AdsenseBanner({ slot, style = {} }){
  if(!SITE.ENABLE_ADS || !SITE.ADS_CLIENT) return null;
  React.useEffect(()=>{ (window.adsbygoogle = window.adsbygoogle || []).push({}); },[]);
  return (
    <ins className="adsbygoogle" style={{display:"block",textAlign:"center",...style}}
      data-ad-client={SITE.ADS_CLIENT} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
  );
}
