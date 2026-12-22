import Image from "next/image";
import {getT} from "@/lib/i18n/server";
import { Building2 } from "lucide-react";

export async function RepresentativeLogo({ name, logo, dark = false }: { name: string; logo: string | null; dark?: boolean }) {
  const t=await getT();
  const vn = logo === "/representatives/vnici-transparent.png";
  const leeb = logo === "/representatives/leeb.png";
  const troy = logo === "/representatives/troy-met.png";
  const darkLogo = dark && troy ? "/representatives/troy-met-dark.png" : !dark && vn ? "/representatives/vnici-light.png" : logo;

  return (
    <div className="flex h-24 w-full shrink-0 items-center justify-center overflow-hidden px-2.5 py-2 sm:h-[112px] sm:px-3">
      {darkLogo ? (
        <div className={"relative h-full w-full overflow-hidden " + (vn ? "max-w-[185px]" : troy || leeb ? "max-w-[260px]" : "max-w-[180px]")}>
          <Image src={darkLogo} alt={`${name} ${t("logosu")}`} fill sizes="(max-width: 767px) 44vw, 260px" className="object-contain object-center" />
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2 text-black/40" role="img" aria-label={`${name} ${t("logo mevcut değil")}`}>
          <Building2 className="h-7 w-7 stroke-[1.4]" />
          <span className="text-center text-xs font-bold uppercase tracking-[0.12em]">{name}</span>
        </div>
      )}
    </div>
  );
}
