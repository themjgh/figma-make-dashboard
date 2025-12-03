import { useTranslation } from "../hooks/useTranslation";
import svgPaths from "../imports/svg-k63amx7z1f";
import { Instagram, Linkedin, Twitter, Send } from "lucide-react";

function Logo() {
  const { t } = useTranslation();
  
  return (
    <div className="content-stretch flex gap-[7.56px] h-[24px] items-start w-[135.56px]">
      <div className="h-[21.171px] relative shrink-0 w-[39px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39 22">
          <g clipPath="url(#clip0_footer)">
            <path d={svgPaths.p3e70eb80} fill="var(--fill-0, #2262FF)" />
            <path d={svgPaths.p3abb0900} fill="var(--fill-0, #2262FF)" />
          </g>
          <defs>
            <clipPath id="clip0_footer">
              <rect fill="white" height="21.1714" width="39" />
            </clipPath>
          </defs>
        </svg>
      </div>
      <p className="font-['Sulphur_Point:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#353535] text-[23.934px] text-center text-nowrap whitespace-pre">
        {t.nav.logo}
      </p>
    </div>
  );
}

function SocialIcons() {
  return (
    <div className="content-stretch flex gap-[14.667px] items-center">
      <a href="#" className="relative shrink-0 size-[20px] text-[#353535] hover:text-[#366bea] transition-colors cursor-pointer">
        <Instagram size={20} />
      </a>
      <a href="#" className="relative shrink-0 size-[20px] text-[#353535] hover:text-[#366bea] transition-colors cursor-pointer">
        <Linkedin size={20} />
      </a>
      <a href="#" className="relative shrink-0 size-[20px] text-[#353535] hover:text-[#366bea] transition-colors cursor-pointer">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <path d={svgPaths.p2fa98280} fill="currentColor" />
        </svg>
      </a>
      <a href="#" className="relative shrink-0 size-[20px] text-[#353535] hover:text-[#366bea] transition-colors cursor-pointer">
        <Twitter size={20} />
      </a>
      <a href="#" className="relative shrink-0 size-[20px] text-[#353535] hover:text-[#366bea] transition-colors cursor-pointer">
        <Send size={20} />
      </a>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="w-full py-12 px-4 lg:px-8 border-t border-[var(--border-divider)] bg-[var(--bg-secondary)] transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <Logo />
        <SocialIcons />
      </div>
    </footer>
  );
}
