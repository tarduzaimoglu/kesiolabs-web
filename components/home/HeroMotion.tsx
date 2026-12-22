"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/lib/i18n/client";

type HeroMotionProps = {
  mobilePoster: string;
  desktopPoster: string;
  mobileVideo: string;
  desktopVideo: string;
};

// Decorative local video; the poster is the initial/low-motion experience.
// The supplied media must have its audio stream removed before publication.
export default function HeroMotion({mobilePoster,desktopPoster,mobileVideo,desktopVideo}:HeroMotionProps) {
  const locale = useLocale();
  const mediaRef = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [eligible,setEligible] = useState(false);
  const [failed,setFailed] = useState(false);
  const [playing,setPlaying] = useState(false);
  const [hasFrame,setHasFrame] = useState(false);
  const [desktop,setDesktop] = useState(false);
  useEffect(()=>{
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop=window.matchMedia("(min-width: 768px)");
    const connection=(navigator as Navigator & {connection?:{saveData?:boolean;effectiveType?:string;addEventListener?:(event:string,listener:()=>void)=>void;removeEventListener?:(event:string,listener:()=>void)=>void}}).connection;
    const update=()=>{
      setEligible(!motion.matches&&!connection?.saveData&&!["2g","slow-2g"].includes(connection?.effectiveType||""));
      setDesktop(desktop.matches);
    };
    update();motion.addEventListener("change",update);desktop.addEventListener("change",update);connection?.addEventListener?.("change",update);
    return ()=>{motion.removeEventListener("change",update);desktop.removeEventListener("change",update);connection?.removeEventListener?.("change",update);};
  },[]);

  useEffect(()=>{
    const media=mediaRef.current;
    if(!eligible||failed||!media)return;
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry?.isIntersecting)media.pause();
      else if(!pausedByUser.current)void media.play().catch(()=>{});
    },{threshold:.12});
    observer.observe(media);
    return ()=>observer.disconnect();
  },[eligible,failed,desktop]);

  const label=playing?(locale==="de"?"Hintergrundvideo pausieren":locale==="en"?"Pause background video":"Arka plan videosunu duraklat"):(locale==="de"?"Hintergrundvideo abspielen":locale==="en"?"Play background video":"Arka plan videosunu oynat");
  return <>
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <picture>
        <source media="(min-width: 768px)" srcSet={desktopPoster} type="image/webp"/>
        <img src={mobilePoster} alt="" width={720} height={900} loading="eager" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover object-center"/>
      </picture>
      {eligible&&!failed&&<video key={desktop?"desktop":"mobile"} ref={mediaRef} src={desktop?desktopVideo:mobileVideo} poster={desktop?desktopPoster:mobilePoster} muted autoPlay={!pausedByUser.current} playsInline loop preload="metadata" tabIndex={-1} aria-hidden="true" onPlaying={()=>{setPlaying(true);setHasFrame(true);}} onPause={()=>setPlaying(false)} onError={()=>{setFailed(true);setHasFrame(false);}} className={"absolute inset-0 h-full w-full object-cover transition-opacity duration-300 "+(hasFrame?"opacity-100":"opacity-0")} style={{objectPosition:"center"}}/>}
      <div className="absolute inset-0 bg-[#10151A]/45"/>
      <div className="absolute inset-0 bg-gradient-to-b from-[#10151A]/20 via-[#10151A]/10 to-[#10151A]/35"/>
    </div>
    {eligible&&!failed&&<button type="button" title={label} aria-label={label} className="absolute bottom-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-black/30 text-white hover:bg-black/60 focus-visible:outline-white sm:bottom-6 sm:right-8" onClick={()=>{const media=mediaRef.current;if(!media)return;if(media.paused){pausedByUser.current=false;void media.play().catch(()=>{});}else{pausedByUser.current=true;media.pause();}}}>{playing?<Pause aria-hidden="true" className="h-4 w-4"/>:<Play aria-hidden="true" className="h-4 w-4"/>}</button>}
  </>;
}
