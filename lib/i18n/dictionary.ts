import type {Locale} from "./locale";
import marketing from "./marketing.json";
import ui from "./ui.json";
import cms from "./cms-products.json";
import supplemental from "./supplemental.json";
type Map = Record<string,string>;
const dictionaries:Record<"en"|"de",Map>={
 en:{...cms.en,...marketing.en,...ui.en,...supplemental.en,"Dil seçin":"Choose language","kg/varil":"kg/barrel","İş Ortağımız":"Our partner","Tahribatsız muayene ve malzeme analiz ekipmanları":"Non-destructive testing and material analysis equipment","Pilates ekipmanları ve spor aksesuarları":"Pilates equipment and sports accessories"},
 de:{...cms.de,...marketing.de,...ui.de,...supplemental.de,"Dil seçin":"Sprache wählen","kg/varil":"kg/Fass","İş Ortağımız":"Unser Partner","Tahribatsız muayene ve malzeme analiz ekipmanları":"Zerstörungsfreie Prüf- und Materialanalysegeräte","Pilates ekipmanları ve spor aksesuarları":"Pilates-Ausrüstung und Sportzubehör"},
};
export function translate(locale:Locale,text:string):string {
 if(locale==="tr" || typeof text!=="string")return text;
 return dictionaries[locale][text]??dictionaries[locale][text.trim()]??(text.includes("\n\n")?text.split(/(\n\s*\n)/).map(part=>dictionaries[locale][part.trim()]??part).join(""):text);
}
// Only display fields are processed; route identifiers, product SKUs, URLs and
// numbers are left alone by exact-key matching.
export function translateObject<T>(locale:Locale,value:T):T {
 if(locale==="tr")return value;
 if(typeof value==="string")return translate(locale,value) as T;
 if(Array.isArray(value))return value.map(x=>translateObject(locale,x)) as T;
 if(value&&typeof value==="object"){
   const protectedKeys=new Set(["id","slug","key","href","url","websiteUrl","groupSlug","image","images","mainImage","coverImage","category","categoryKey","date","sortOrder","articleType","previewDraft"]);
   return Object.fromEntries(Object.entries(value).map(([key,v])=>[key,protectedKeys.has(key)?v:translateObject(locale,v)])) as T;
 }
 return value;
}
