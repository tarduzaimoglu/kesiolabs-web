import topics from "./topics.json";
import products from "./products.json";
import type { Locale } from "@/lib/i18n/locale";
export type SupportAnswer={text:string;route:string;engine?:"local"|"ai";diagnostic?:"disabled"|"selected"|"unknown"|"rate-limit"|"auth"|"unavailable"|"invalid-output"|"timeout"|"privacy"};
export type Entry={id:string;route:string;keys:Record<Locale,string[]>;answers:Record<Locale,string>};
export const supportCopy={
tr:{title:"KesioLabs destek",demo:"Önizleme · Tanımlı bilgi asistanı",ai:"Yapay zekâ önizlemesi · İnsan değil",aiAnswer:"Yapay zekâ ile seçildi",localAnswer:"Doğrulanmış yerel yanıt",open:"Destek",close:"Desteği kapat",reset:"Sohbeti sıfırla",welcome:"Merhaba! Ürün gruplarımız, tasarım, 3D üretim ve teklif süreci hakkında size yardımcı olabilirim.",prompts:["3D baskı hizmeti hakkında bilgi","Teklif nasıl alınır?","Ürün gruplarınız nelerdir?"],more:"İlgili sayfaya git",waiting:"Yanıt hazırlanıyor…",localNotice:"Demo: Mesajlar bu tarayıcıda kalır. Gerçek yapay zekâ servisine gönderilmez.",privacyNotice:"Deneme: Yalnızca tanınan genel ürün ve konu terimleri Cloudflare AI ile işlenir. Kişisel veya gizli bilgi paylaşmayın.",placeholder:"Sorunuzu yazın…",send:"Gönder",limit:"Yeni soru için sohbeti sıfırlayın.",team:"Ekibe ulaşın",email:"E-posta",fallback:"Bu konuda doğrulanmış bir yanıtım yok. KesioLabs ekibiyle iletişim kurarak ayrıntıları netleştirebilirsiniz."},
en:{title:"KesioLabs support",demo:"Preview · Curated information assistant",ai:"AI preview · Not a human",aiAnswer:"AI-selected answer",localAnswer:"Verified local answer",open:"Support",close:"Close support",reset:"Reset chat",welcome:"Hello! I can help with our product groups, design, 3D production and quotation process.",prompts:["Tell me about 3D printing","How do I request a quote?","What product groups do you offer?"],more:"Visit the relevant page",waiting:"Preparing your answer…",localNotice:"Demo: Messages stay in this browser and are not sent to an AI service.",privacyNotice:"Trial: Only recognised public product and topic terms are processed by Cloudflare AI. Do not share personal or confidential information.",placeholder:"Ask a question…",send:"Send",limit:"Reset the chat to ask another question.",team:"Contact the team",email:"Email",fallback:"I don't have a verified answer to that question. Contact the KesioLabs team to clarify the details."},
de:{title:"KesioLabs Support",demo:"Vorschau · Assistent mit geprüften Informationen",ai:"KI-Vorschau · Kein Mensch",aiAnswer:"KI-gewählte Antwort",localAnswer:"Geprüfte lokale Antwort",open:"Support",close:"Support schließen",reset:"Chat zurücksetzen",welcome:"Hallo! Ich helfe Ihnen bei Fragen zu unseren Produktgruppen, Konstruktion, 3D-Fertigung und Angebotsanfragen.",prompts:["Informationen zum 3D-Druck","Wie erhalte ich ein Angebot?","Welche Produktgruppen gibt es?"],more:"Zur passenden Seite",waiting:"Antwort wird vorbereitet…",localNotice:"Demo: Nachrichten bleiben im Browser und werden nicht an einen KI-Dienst gesendet.",privacyNotice:"Test: Nur erkannte öffentliche Produkt- und Themenbegriffe werden von Cloudflare AI verarbeitet. Teilen Sie keine persönlichen oder vertraulichen Daten.",placeholder:"Ihre Frage…",send:"Senden",limit:"Setzen Sie den Chat für eine neue Frage zurück.",team:"Team kontaktieren",email:"E-Mail",fallback:"Dazu habe ich keine geprüfte Antwort. Kontaktieren Sie das KesioLabs-Team, um die Einzelheiten zu klären."}
} as const;
export const entries:Entry[]=[...topics,...products];
function normalize(value:string,locale:Locale){return value.toLocaleLowerCase(locale).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i").replace(/[^\p{L}\p{N}]+/gu," ").trim()}
export function retrieve(question:string,locale:Locale){
 const q=" "+normalize(question,locale)+" ";
 const match=(e:Entry)=>e.keys[locale].some(k=>q.includes(" "+normalize(k,locale)+" "));
 const get=(id:string)=>entries.find(e=>e.id===id)!;
 if(match(get("returns")))return [get("returns")];
 if(match(get("privacy")))return [get("privacy")];
 const exactProducts=products.filter(match);
 if(match(get("quote")))return [exactProducts.length || match(get("catalogue")) ? get("equipment-quote") : get("quote")];
 if(exactProducts.length===1)return exactProducts;
 if(exactProducts.length>1)return [];
 return entries.map(e=>({e,score:e.keys[locale].reduce((n,k)=>n+(q.includes(" "+normalize(k,locale)+" ")?Math.max(1,k.split(" ").length):0),0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).map(x=>x.e).slice(0,3)
}
export function answerSupport(question:string,locale:Locale):SupportAnswer{
 const e=retrieve(question,locale)[0];return e?{text:e.answers[locale],route:e.route}:{text:supportCopy[locale].fallback,route:"/contact"};
}
