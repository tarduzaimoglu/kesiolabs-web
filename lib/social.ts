import { Instagram, Linkedin, type LucideIcon } from "lucide-react";
export type SocialLink = {id:string;label:string;url:string;icon:LucideIcon;order:number};
export const SOCIAL_LINKS:readonly SocialLink[] = [
  {id:"linkedin",label:"LinkedIn",url:"https://www.linkedin.com/company/kesiolabs-endüstriyel-tasarım-3d-üretim-ve-prototipleme/posts/",icon:Linkedin,order:10},
  {id:"instagram",label:"Instagram",url:"https://instagram.com/kesiolabs",icon:Instagram,order:20},
];
