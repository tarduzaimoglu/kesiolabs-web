import Image from "next/image";
import { Building2 } from "lucide-react";

export function RepresentativeLogo({ name, logo }: { name: string; logo: string | null }) {
  return (
    <div className={"flex h-20 w-full shrink-0 items-center justify-center overflow-hidden px-2.5 py-2 sm:h-24 sm:px-3 " + (logo === "/representatives/vnici-transparent.png" ? "bg-[#262626]" : "bg-white")}>
      {logo ? (
        <div className="relative h-full w-full overflow-hidden">
          <Image src={logo} alt={`${name} logosu`} fill sizes="(max-width: 767px) 44vw, 190px" className="object-contain object-center" />
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2 text-black/40" role="img" aria-label={`${name} logosu mevcut değil`}>
          <Building2 className="h-7 w-7 stroke-[1.4]" />
          <span className="text-center text-xs font-bold uppercase tracking-[0.12em]">{name}</span>
        </div>
      )}
    </div>
  );
}
