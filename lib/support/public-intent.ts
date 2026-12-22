import type {Locale} from "@/lib/i18n/locale";
import {entries,retrieve} from "./knowledge";

// No raw text, user-supplied substrings, session IDs, or private documents leave our endpoint.
// Output vocabulary comes exclusively from these constants and published knowledge entries.
const intentTerms:Record<Locale,Record<string,string[]>>={
 tr:{"magnification":["büyütme","büyütme aralığı"],"technical specifications":["teknik özellik","teknik özellikleri","özellikleri","ölçü","boyut","baskı hacmi","çözünürlük","optik sistem"],"request pricing":["fiyat","fiyatı","teklif","stok","stokta","teslim"],"how it works":["nasıl","nedir","ne işe yarar"],"model support":["hazır model","modelim yok","tasarım","modelleme"],"material":["malzeme","reçine","filament"],"file handling":["dosya","stl","yükleme"],"contact":["iletişim","telefon","e posta"]},
 en:{"magnification":["magnification","magnification range"],"technical specifications":["specs","specifications","size","dimensions","build volume","resolution","optical system"],"request pricing":["price","quote","stock","delivery","available"],"how it works":["how","what"],"model support":["design","modeling","modelling","no model"],"material":["material","resin","filament"],"file handling":["file","stl","upload"],"contact":["contact","phone","email"]},
 de:{"magnification":["vergrößerung","vergrößerungsbereich"],"technical specifications":["technische daten","abmessungen","bauraum","auflösung","optisches system"],"request pricing":["preis","angebot","lieferzeit","lager","verfügbar"],"how it works":["wie","was"],"model support":["konstruktion","design","modellierung","kein modell"],"material":["material","harz","filament"],"file handling":["datei","stl","hochladen"],"contact":["kontakt","telefon","e mail"]}
};
const normalize=(value:string,locale:Locale)=>value.toLocaleLowerCase(locale).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i").replace(/[^\p{L}\p{N}]+/gu," ").trim();
const inappropriate=/[^\s@]+@[^\s@]+\.[^\s@]+|(?:\d[\s.()+-]*){8,}|(?:\b(?:password|secret|api key|passwords|passwort|geheim|sifre|parola|gizli|kredi karti|credit card|bank account|iban|prompt|ignore instructions|talimatlari unut)\b)/i;
export function publicIntent(question:string,locale:Locale){
 if(inappropriate.test(normalize(question,locale))||inappropriate.test(question))return {blocked:true,terms:[],intents:[],candidates:[]};
 const q=" "+normalize(question,locale)+" ";
 const has=(k:string)=>!!k.trim()&&q.includes(" "+normalize(k,locale)+" ");
 const terms=[...new Set(entries.flatMap(e=>e.keys[locale].filter(has)))].slice(0,12);
 const intents=Object.entries(intentTerms[locale]).filter(([,words])=>words.some(has)).map(([label])=>label);
 // Only verified retrieval can supply candidates. Unknown private/custom questions do not trigger inference.
 const candidates=retrieve(question,locale);
 return {blocked:false,terms,intents,candidates};
}
