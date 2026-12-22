import Image from "next/image";
import { Building2 } from "lucide-react";

export function RepresentativeLogo({ name, logo, dark = false }: { name: string; logo: string | null; dark?: boolean }) {
  const vn = logo === "/representatives/vnici-transparent.png";
  const troy = logo === "/representatives/troy-met.png";
  const darkLogo = dark && troy ? "/representatives/troy-met-dark.png" : logo;
  const compatibleDark = dark && (vn || troy);

  return (
    <div className={"flex h-16 w-full shrink-0 items-center justify-center overflow-hidden px-2.5 py-2 sm:h-[76px] sm:px-3 " + (compatibleDark ? "bg-transparent" : vn ? "bg-[#262626]" : "bg-white")}>
      {darkLogo ? (
        <div className={"relative h-full w-full overflow-hidden " + (vn ? "max-w-[132px]" : troy ? "max-w-[190px]" : "max-w-[180px]")}>
          <Image src={darkLogo} alt={`${name} logosu`} fill sizes="(max-width: 767px) 44vw, 190px" className="object-contain object-center" />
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
