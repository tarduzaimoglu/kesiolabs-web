import { SOCIAL_LINKS } from "@/lib/social";

type Variant="utility"|"mobile"|"footer";
export default function SocialLinks({variant}:{variant:Variant}){
  const utility=variant==="utility";
  return <div className={utility?"inline-flex items-center gap-0.5":variant==="mobile"?"flex flex-wrap justify-center gap-x-4":"grid gap-2"} data-social-links={variant}>
    {[...SOCIAL_LINKS].sort((a,b)=>a.order-b.order).map(item=>{
      const Icon=item.icon;
      const classes=utility?"inline-flex h-10 w-8 shrink-0 items-center justify-center hover:opacity-75 focus-visible:outline-offset-[-2px]":variant==="mobile"?"flex min-h-11 min-w-11 items-center justify-center gap-2 text-xs font-semibold":"flex min-h-11 items-center gap-3 hover:text-white";
      return <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={"KesioLabs "+item.label} className={classes}><Icon aria-hidden="true" className={"h-4 w-4 shrink-0 "+(variant==="footer"?"text-[#EF756C]":"")}/>{!utility&&item.label}</a>;
    })}
  </div>;
}
