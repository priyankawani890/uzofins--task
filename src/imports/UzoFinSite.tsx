import logoImg from "../assets/logo.png"
import svgPaths from "./svg-loealapqu4";
import imgAbstract from "figma:asset/46317bad44d2419041b8f323021810a11883ea29.png";
import imgStartBuilding001BgPng from "figma:asset/1e38275172036e715375cf7cdb7642f633e5c226.png";
import imgImage from "figma:asset/840301b68db2db5ee5fd1c6aeb2dbd3555019f48.png";
import imgImage1 from "figma:asset/24716b77611d516471ea51e2d564ce1da541c948.png";
import imgImageR from "figma:asset/9577caca18dc7bbbafd23d2f87e0d55115de2444.png";
import imgImage2 from "figma:asset/3537bca2ecceae762bc879aeebc6266858e22651.png";
import imgImage3 from "figma:asset/c74adee8e9ac6591a15168d3854de1bd657ae0a3.png";
import imgImage4 from "figma:asset/fd9f0622e847d68e0fee383bd80ac56bb199773d.png";
import imgImage5 from "figma:asset/fd47fd63fd6bbd9bb7e0a1cf38e71350cc2af544.png";
import imgImage6 from "figma:asset/f1ad1bc2239279fd78a7f35aed558bdb154c5924.png";
import imgImage7 from "figma:asset/5c0acb9275a2f47d4b1c63ee7f22888afb464d95.png";
import imgImage8 from "figma:asset/0a1e2f4df84d662e60cbd912916d13d981b4c681.png";

function Logo() {
  return (
   <img src={logoImg} alt="UzOFiN Logo" className="object-contain opacity-100" style={{ width: '114px', height: '39.31px' }} />
  );
}

function UzoFinLogoSource() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[84px] items-start relative shrink-0 w-[228px]" data-name="UzoFin Logo - Source">
      <div className="flex items-center justify-center leading-[0] relative shrink-0">
        <div className="-scale-y-100 flex-none rotate-180">
          <Logo />
        </div>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-full not-italic relative shrink-0 text-[#c4c4c4] text-[15.616px] tracking-[1.5616px] w-[min-content] whitespace-pre-wrap">Connect. Control. Comply</p>
    </div>
  );
}

function TitleAndSubtitle() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Title and Subtitle">
      <div className="flex flex-col font-['Lato:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(196,196,196,0.6)] w-[328.623px]">
        <p className="leading-[1.4] whitespace-pre-wrap">Experience the new age of payments with UzOFin and explore new growth opportunities to reach greater heights</p>
      </div>
    </div>
  );
}

function LogoAndText() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="Logo and Text">
      <UzoFinLogoSource />
      <TitleAndSubtitle />
    </div>
  );
}

function CompsTxtCurrentAccount() {
  return (
    <div className="h-[22px] relative shrink-0 w-[150px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap">AI Banking</p>
    </div>
  );
}

function CompsTxtCurrentAccount1() {
  return (
    <div className="h-[22px] relative shrink-0 w-[150px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap">Payment</p>
    </div>
  );
}

function CompsTxtCurrentAccount2() {
  return (
    <div className="h-[22px] relative shrink-0 w-[150px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap">Payout</p>
    </div>
  );
}

function CompsTxtCurrentAccount3() {
  return (
    <div className="h-[22px] relative shrink-0 w-[160px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap">Merchant Onboarding</p>
    </div>
  );
}

function CompsTxtCurrentAccount4() {
  return (
    <div className="h-[22px] relative shrink-0 w-[150px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap">FRM</p>
    </div>
  );
}

function AiBanking1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="AI Banking">
      <CompsTxtCurrentAccount />
      <CompsTxtCurrentAccount1 />
      <CompsTxtCurrentAccount2 />
      <CompsTxtCurrentAccount3 />
      <CompsTxtCurrentAccount4 />
    </div>
  );
}

function AiBanking() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[150px]" data-name="AI Banking">
      <div className="bg-clip-text bg-gradient-to-t flex flex-col font-['Poppins:SemiBold',sans-serif] from-[#37ccf7] justify-center leading-[0] not-italic relative shrink-0 text-[14px] to-[#39105e] tracking-[0.28px] uppercase w-full" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="leading-[1.4] whitespace-pre-wrap">Products</p>
      </div>
      <AiBanking1 />
    </div>
  );
}

function CompsTxtCurrentAccount5() {
  return (
    <div className="h-[22px] relative shrink-0 w-[150px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap">About Us</p>
    </div>
  );
}

function CompsTxtCurrentAccount6() {
  return (
    <div className="h-[22px] relative shrink-0 w-[150px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap">Help Center</p>
    </div>
  );
}

function CompsTxtCurrentAccount7() {
  return (
    <div className="h-[22px] relative shrink-0 w-[150px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap">Contact</p>
    </div>
  );
}

function Payment1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Payment">
      <CompsTxtCurrentAccount5 />
      <CompsTxtCurrentAccount6 />
      <CompsTxtCurrentAccount7 />
    </div>
  );
}

function Payment() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[120px]" data-name="Payment">
      <div className="bg-clip-text bg-gradient-to-t flex flex-col font-['Poppins:SemiBold',sans-serif] from-[#37ccf7] justify-center leading-[0] not-italic relative shrink-0 text-[14px] to-[#39105e] tracking-[0.28px] uppercase w-full" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="leading-[1.4] whitespace-pre-wrap">Company</p>
      </div>
      <Payment1 />
    </div>
  );
}

function CompsTxtCurrentAccount8() {
  return (
    <div className="h-[22px] relative shrink-0 w-[150px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap">Cookie Policy</p>
    </div>
  );
}

function CompsTxtCurrentAccount9() {
  return (
    <div className="h-[22px] relative shrink-0 w-[150px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap">Privacy Policy</p>
    </div>
  );
}

function CompsTxtCurrentAccount10() {
  return (
    <div className="h-[22px] relative shrink-0 w-[150px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap">Terms of Service</p>
    </div>
  );
}

function Policies1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Policies">
      <CompsTxtCurrentAccount8 />
      <CompsTxtCurrentAccount9 />
      <CompsTxtCurrentAccount10 />
    </div>
  );
}

function Policies() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[150px]" data-name="Policies">
      <div className="bg-clip-text bg-gradient-to-t flex flex-col font-['Poppins:SemiBold',sans-serif] from-[#37ccf7] justify-center leading-[0] not-italic relative shrink-0 text-[14px] to-[#39105e] tracking-[0.28px] uppercase w-full" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="leading-[1.4] whitespace-pre-wrap">Legal</p>
      </div>
      <Policies1 />
    </div>
  );
}

function CompsAssetLindedIn() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Comps/Asset/LindedIn">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Comps/Asset/LindedIn">
          <rect fill="url(#paint0_linear_1_7433)" fillOpacity="0.16" height="36" rx="18" width="36" />
          <rect height="35" rx="17.5" stroke="url(#paint1_linear_1_7433)" strokeLinecap="round" strokeOpacity="0.24" width="35" x="0.5" y="0.5" />
          <path d={svgPaths.p3f830100} fill="var(--fill-0, #94A3B8)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_7433" x1="1.78848" x2="29.3471" y1="41.838" y2="9.73991">
            <stop stopColor="#7058EE" />
            <stop offset="0.53" stopColor="#C94DB5" />
            <stop offset="1" stopColor="#D8A557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_7433" x1="1.78848" x2="29.3471" y1="41.838" y2="9.73991">
            <stop stopColor="#7058EE" />
            <stop offset="0.53" stopColor="#C94DB5" />
            <stop offset="1" stopColor="#D8A557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function CompsTxtCurrentAccount11() {
  return (
    <div className="h-[22px] relative shrink-0 w-[150px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'liga' 0" }}>
        /uzofin
      </p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <CompsAssetLindedIn />
      <CompsTxtCurrentAccount11 />
    </div>
  );
}

function CompsAssetLindedIn1() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Comps/Asset/LindedIn">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Comps/Asset/LindedIn">
          <rect fill="url(#paint0_linear_1_6896)" fillOpacity="0.16" height="36" rx="18" width="36" />
          <rect height="35" rx="17.5" stroke="url(#paint1_linear_1_6896)" strokeLinecap="round" strokeOpacity="0.24" width="35" x="0.5" y="0.5" />
          <path d={svgPaths.p121cec00} fill="var(--fill-0, #94A3B8)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_6896" x1="1.78848" x2="29.3471" y1="41.838" y2="9.73991">
            <stop stopColor="#7058EE" />
            <stop offset="0.53" stopColor="#C94DB5" />
            <stop offset="1" stopColor="#D8A557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_6896" x1="1.78848" x2="29.3471" y1="41.838" y2="9.73991">
            <stop stopColor="#7058EE" />
            <stop offset="0.53" stopColor="#C94DB5" />
            <stop offset="1" stopColor="#D8A557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function CompsTxtCurrentAccount12() {
  return (
    <div className="h-[22px] relative shrink-0 w-[150px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'liga' 0" }}>
        /uzofin
      </p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <CompsAssetLindedIn1 />
      <CompsTxtCurrentAccount12 />
    </div>
  );
}

function CompsAssetLindedIn2() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Comps/Asset/LindedIn">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Comps/Asset/LindedIn">
          <rect fill="url(#paint0_linear_1_2081)" fillOpacity="0.16" height="36" rx="18" width="36" />
          <rect height="35" rx="17.5" stroke="url(#paint1_linear_1_2081)" strokeLinecap="round" strokeOpacity="0.24" width="35" x="0.5" y="0.5" />
          <path d={svgPaths.pf5330c0} fill="var(--fill-0, #94A3B8)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2081" x1="1.78848" x2="29.3471" y1="41.838" y2="9.73991">
            <stop stopColor="#7058EE" />
            <stop offset="0.53" stopColor="#C94DB5" />
            <stop offset="1" stopColor="#D8A557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_2081" x1="1.78848" x2="29.3471" y1="41.838" y2="9.73991">
            <stop stopColor="#7058EE" />
            <stop offset="0.53" stopColor="#C94DB5" />
            <stop offset="1" stopColor="#D8A557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function CompsTxtCurrentAccount13() {
  return (
    <div className="h-[22px] relative shrink-0 w-[150px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'liga' 0" }}>
        /uzofin
      </p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <CompsAssetLindedIn2 />
      <CompsTxtCurrentAccount13 />
    </div>
  );
}

function CompsAssetLindedIn3() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Comps/Asset/LindedIn">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Comps/Asset/LindedIn">
          <rect fill="url(#paint0_linear_1_2616)" fillOpacity="0.16" height="36" rx="18" width="36" />
          <rect height="35" rx="17.5" stroke="url(#paint1_linear_1_2616)" strokeLinecap="round" strokeOpacity="0.24" width="35" x="0.5" y="0.5" />
          <path d={svgPaths.p1f991900} fill="var(--fill-0, #94A3B8)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2616" x1="1.78848" x2="29.3471" y1="41.838" y2="9.73991">
            <stop stopColor="#7058EE" />
            <stop offset="0.53" stopColor="#C94DB5" />
            <stop offset="1" stopColor="#D8A557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_2616" x1="1.78848" x2="29.3471" y1="41.838" y2="9.73991">
            <stop stopColor="#7058EE" />
            <stop offset="0.53" stopColor="#C94DB5" />
            <stop offset="1" stopColor="#D8A557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function CompsTxtCurrentAccount14() {
  return (
    <div className="h-[22px] relative shrink-0 w-[150px]" data-name="Comps/Txt/Current Account">
      <p className="absolute font-['Lato:Regular',sans-serif] inset-0 leading-[1.4] not-italic text-[16px] text-[rgba(196,196,196,0.6)] tracking-[-0.32px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'liga' 0" }}>
        /uzofin
      </p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <CompsAssetLindedIn3 />
      <CompsTxtCurrentAccount14 />
    </div>
  );
}

function Policies3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Policies">
      <Frame1 />
      <Frame2 />
      <Frame3 />
      <Frame4 />
    </div>
  );
}

function Policies2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[100px]" data-name="Policies">
      <div className="bg-clip-text bg-gradient-to-t flex flex-col font-['Poppins:SemiBold',sans-serif] from-[#37ccf7] justify-center leading-[0] not-italic relative shrink-0 text-[14px] to-[#39105e] tracking-[0.28px] uppercase w-full" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="leading-[1.4] whitespace-pre-wrap">Social</p>
      </div>
      <Policies3 />
    </div>
  );
}

function FooterLinks() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[96px] items-start justify-end min-h-px min-w-px relative" data-name="Footer Links">
      <AiBanking />
      <Payment />
      <Policies />
      <Policies2 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <LogoAndText />
      <FooterLinks />
    </div>
  );
}

function PrivacyPolicy() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Privacy Policy">
      <p className="font-['Lato:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[14px] text-[rgba(196,196,196,0.5)] text-center tracking-[-0.28px]">India (EN)</p>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Content">
      <p className="font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(196,196,196,0.5)]">Copyright © 2025 UzOFin. All rights reserved</p>
      <PrivacyPolicy />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="h-0 relative shrink-0 w-full" data-name="Footer Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1448 1">
            <line id="Footer Line" stroke="var(--stroke-0, #C4C4C4)" strokeOpacity="0.25" x2="1448" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Content />
    </div>
  );
}

function COntent() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-[1448px]" data-name="cONTENT">
      <div className="h-0 relative shrink-0 w-full" data-name="Footer Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1448 1">
            <line id="Footer Line" stroke="url(#paint0_linear_1_6361)" x2="1448" y1="0.5" y2="0.5" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_6361" x1="724" x2="724" y1="2" y2="-0.0763807">
                <stop stopColor="#37CCF7" />
                <stop offset="1" stopColor="#39105E" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <Container />
      <Container1 />
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bottom-[-21px] content-stretch flex flex-col items-center left-0 overflow-clip pb-[48px] pt-[96px] w-[1732px]" data-name="Footer">
      <COntent />
    </div>
  );
}

function Abstract() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[403.92px] left-[calc(50%-160px)] top-[calc(50%-43.5px)] w-[870px]" data-name="Abstract">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAbstract} />
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[4px] h-[20px] items-start justify-end leading-[0] overflow-clip relative shrink-0 text-[#f4f0ff] text-[14px] w-[14px] whitespace-nowrap" data-name="Arrow">
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
    </div>
  );
}

function Cta1() {
  return (
    <div className="relative rounded-[36px] shrink-0" data-name="CTA 1" style={{ backgroundImage: "linear-gradient(118.684deg, rgb(140, 1, 250) 2.9897%, rgb(0, 0, 0) 102.28%)" }}>
      <div className="content-stretch flex gap-[10px] items-start not-italic overflow-clip px-[24px] py-[16px] relative rounded-[inherit]">
        <p className="font-['Poppins:Regular',sans-serif] leading-[20px] relative shrink-0 text-[16px] text-center text-white uppercase">Book a Demo</p>
        <Arrow />
      </div>
      <div aria-hidden="true" className="absolute border border-[#440178] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Arrow1() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[4px] h-[20px] items-start justify-end leading-[0] overflow-clip relative shrink-0 text-[#f4f0ff] text-[14px] w-[14px] whitespace-nowrap" data-name="Arrow">
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
    </div>
  );
}

function Cta2() {
  return (
    <div className="relative rounded-[36px] shrink-0" data-name="CTA 2">
      <div className="content-stretch flex gap-[10px] items-start not-italic overflow-clip px-[24px] py-[16px] relative rounded-[inherit]">
        <p className="font-['Poppins:Regular',sans-serif] leading-[20px] relative shrink-0 text-[16px] text-center text-white uppercase">Build AI</p>
        <Arrow1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ba9cff] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Cta() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-name="CTA">
      <Cta1 />
      <Cta2 />
    </div>
  );
}

function Content1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[96px] items-center left-1/2 top-[calc(50%+63.5px)] w-[962px]" data-name="Content">
      <div className="flex flex-col font-['Aeonik_TRIAL:Light',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-[96px] text-center text-white tracking-[2px] whitespace-nowrap">
        <p className="font-['Poppins:Light',sans-serif] leading-[96px] mb-0">The future of your</p>
        <p>
          <span className="font-['Poppins:Light',sans-serif] leading-[96px]">{`industry `}</span>
          <span className="bg-clip-text font-['Poppins:Medium',sans-serif] leading-[96px]" style={{ backgroundImage: "linear-gradient(45.1044deg, rgb(113, 77, 255) 0%, rgb(156, 131, 255) 31.28%, rgb(225, 81, 255) 77.97%, rgb(255, 247, 89) 95.64%)", WebkitTextFillColor: "transparent" }}>
            starts here
          </span>
        </p>
      </div>
      <Cta />
    </div>
  );
}

function Section6() {
  return (
    <div className="absolute h-[547px] left-0 right-0 top-[5034px]" data-name="Section 7">
      <Abstract />
      <Content1 />
    </div>
  );
}

function GradientBgMove() {
  return (
    <div className="absolute h-[964px] left-0 top-0 w-[1732px]" data-name="Gradient BG move">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1732 964">
        <g clipPath="url(#clip0_1_7164)" id="Gradient BG move">
          <g filter="url(#filter0_f_1_7164)" id="Ellipse 179459">
            <circle cx="346.301" cy="706.958" fill="var(--fill-0, #37CCF7)" r="257.042" />
          </g>
          <g filter="url(#filter1_f_1_7164)" id="Ellipse 179458">
            <circle cx="1385.48" cy="257.042" fill="var(--fill-0, #8C01FA)" r="257.042" />
          </g>
        </g>
        <defs>
          <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="2656.31" id="filter0_f_1_7164" width="2656.31" x="-981.852" y="-621.196">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_1_7164" stdDeviation="535.556" />
          </filter>
          <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="2656.31" id="filter1_f_1_7164" width="2656.31" x="57.3228" y="-1071.11">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_1_7164" stdDeviation="535.556" />
          </filter>
          <clipPath id="clip0_1_7164">
            <rect fill="white" height="964" width="1732" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[16px] items-center not-italic relative shrink-0 w-full" data-name="Title">
      <p className="leading-none relative shrink-0 text-[#37ccf7] text-[36px]">24/7 support</p>
      <p className="leading-[0] relative shrink-0 text-[96px] text-white">
        <span className="leading-[0.9]">{`Industry `}</span>
        <span className="bg-clip-text leading-[0.9]" style={{ backgroundImage: "linear-gradient(26.6965deg, rgb(113, 77, 255) 0%, rgb(156, 131, 255) 59.615%, rgb(225, 81, 255) 77.97%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)", WebkitTextFillColor: "transparent" }}>
          Standard
        </span>
      </p>
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[24px] items-center justify-center not-italic relative shrink-0 text-center whitespace-pre-wrap" data-name="Content">
      <p className="leading-[normal] relative shrink-0 text-[30px] text-white w-[400px]">{`Modern & clean design`}</p>
      <p className="leading-[0] relative shrink-0 text-[22px] text-[rgba(255,255,255,0.8)] w-[400px]">
        <span className="leading-[normal]">{`Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. `}</span>
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[normal] underline">Know more</span>
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col gap-[30px] h-[320px] items-end justify-center left-[-824px] px-[30px] py-[40px] rounded-[20px] top-0 w-[460px]" data-name="1">
      <div aria-hidden="true" className="absolute border border-[#343434] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Content2 />
      <div className="absolute bottom-[71px] right-[71px] size-px" data-name="task_alt">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d={svgPaths.p33a13e00} fill="url(#paint0_linear_1_4757)" id="task_alt" opacity="0" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4757" x1="0.172957" x2="1" y1="0.817922" y2="0.0918044">
              <stop stopColor="#6300B1" />
              <stop offset="1" stopColor="#8C01FA" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[24px] items-center justify-center not-italic relative shrink-0 text-center whitespace-pre-wrap" data-name="Content">
      <p className="leading-[normal] relative shrink-0 text-[30px] text-white w-[400px]">Easy to customize</p>
      <p className="leading-[0] relative shrink-0 text-[22px] text-[rgba(255,255,255,0.8)] w-[400px]">
        <span className="leading-[normal]">{`Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. `}</span>
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[normal] underline">Know more</span>
      </p>
    </div>
  );
}

function Component1() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col gap-[30px] h-[320px] items-end justify-center left-[-334px] px-[30px] py-[40px] rounded-[20px] top-[120px] w-[460px]" data-name="2">
      <div aria-hidden="true" className="absolute border border-[#343434] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Content3 />
      <div className="absolute bottom-[71px] right-[71px] size-px" data-name="task_alt">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d={svgPaths.p33a13e00} fill="url(#paint0_linear_1_4757)" id="task_alt" opacity="0" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4757" x1="0.172957" x2="1" y1="0.817922" y2="0.0918044">
              <stop stopColor="#6300B1" />
              <stop offset="1" stopColor="#8C01FA" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[24px] items-center justify-center not-italic relative shrink-0 text-center whitespace-pre-wrap" data-name="Content">
      <p className="leading-[normal] relative shrink-0 text-[30px] text-white w-[400px]">{`Scalability & Integration`}</p>
      <p className="leading-[0] relative shrink-0 text-[22px] text-[rgba(255,255,255,0.8)] w-[400px]">
        <span className="leading-[normal]">{`Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. `}</span>
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[normal] underline">Know more</span>
      </p>
    </div>
  );
}

function Component2() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col gap-[30px] h-[320px] items-end justify-center left-[156px] px-[30px] py-[40px] rounded-[20px] top-0 w-[460px]" data-name="3">
      <div aria-hidden="true" className="absolute border border-[#343434] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Content4 />
      <div className="absolute bottom-[71px] right-[71px] size-px" data-name="task_alt">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d={svgPaths.p33a13e00} fill="url(#paint0_linear_1_4757)" id="task_alt" opacity="0" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4757" x1="0.172957" x2="1" y1="0.817922" y2="0.0918044">
              <stop stopColor="#6300B1" />
              <stop offset="1" stopColor="#8C01FA" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[24px] items-center justify-center not-italic relative shrink-0 text-center whitespace-pre-wrap" data-name="Content">
      <p className="leading-[normal] relative shrink-0 text-[30px] text-white w-[400px]">Step-by-step guide</p>
      <p className="leading-[0] relative shrink-0 text-[22px] text-[rgba(255,255,255,0.8)] w-[400px]">
        <span className="leading-[normal]">{`Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. `}</span>
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[normal] underline">Know more</span>
      </p>
    </div>
  );
}

function Component3() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col gap-[30px] h-[320px] items-end justify-center left-[646px] px-[30px] py-[40px] rounded-[20px] top-[120px] w-[460px]" data-name="4">
      <div aria-hidden="true" className="absolute border border-[#343434] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Content5 />
      <div className="absolute bottom-[71px] right-[71px] size-px" data-name="task_alt">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d={svgPaths.p33a13e00} fill="url(#paint0_linear_1_4757)" id="task_alt" opacity="0" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4757" x1="0.172957" x2="1" y1="0.817922" y2="0.0918044">
              <stop stopColor="#6300B1" />
              <stop offset="1" stopColor="#8C01FA" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[24px] items-center justify-center not-italic relative shrink-0 text-center whitespace-pre-wrap" data-name="Content">
      <p className="leading-[normal] relative shrink-0 text-[30px] text-white w-[400px]">SaaS based solution</p>
      <p className="leading-[0] relative shrink-0 text-[22px] text-[rgba(255,255,255,0.8)] w-[400px]">
        <span className="leading-[normal]">{`Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. `}</span>
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[normal] underline">Know more</span>
      </p>
    </div>
  );
}

function Component4() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col gap-[30px] h-[320px] items-end justify-center left-[1136px] px-[30px] py-[40px] rounded-[20px] top-0 w-[460px]" data-name="5">
      <div aria-hidden="true" className="absolute border border-[#343434] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Content6 />
      <div className="absolute bottom-[71px] right-[71px] size-px" data-name="task_alt">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d={svgPaths.p33a13e00} fill="url(#paint0_linear_1_4757)" id="task_alt" opacity="0" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4757" x1="0.172957" x2="1" y1="0.817922" y2="0.0918044">
              <stop stopColor="#6300B1" />
              <stop offset="1" stopColor="#8C01FA" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[24px] items-center justify-center not-italic relative shrink-0 text-center whitespace-pre-wrap" data-name="Content">
      <p className="leading-[normal] relative shrink-0 text-[30px] text-white w-[400px]">{`Modern & clean design`}</p>
      <p className="leading-[0] relative shrink-0 text-[22px] text-[rgba(255,255,255,0.8)] w-[400px]">
        <span className="leading-[normal]">{`Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. `}</span>
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[normal] underline">Know more</span>
      </p>
    </div>
  );
}

function Component5() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col gap-[30px] h-[320px] items-end justify-center px-[30px] py-[40px] right-[-354px] rounded-[20px] top-[120px] w-[460px]" data-name="6">
      <div aria-hidden="true" className="absolute border border-[#343434] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Content7 />
      <div className="absolute bottom-[71px] right-[71px] size-px" data-name="task_alt">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d={svgPaths.p33a13e00} fill="url(#paint0_linear_1_4757)" id="task_alt" opacity="0" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4757" x1="0.172957" x2="1" y1="0.817922" y2="0.0918044">
              <stop stopColor="#6300B1" />
              <stop offset="1" stopColor="#8C01FA" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Content8() {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[24px] items-center justify-center not-italic relative shrink-0 text-center whitespace-pre-wrap" data-name="Content">
      <p className="leading-[normal] relative shrink-0 text-[30px] text-white w-[400px]">Easy to customize</p>
      <p className="leading-[0] relative shrink-0 text-[22px] text-[rgba(255,255,255,0.8)] w-[400px]">
        <span className="leading-[normal]">{`Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed. `}</span>
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[normal] underline">Know more</span>
      </p>
    </div>
  );
}

function Component6() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col gap-[30px] h-[320px] items-end justify-center px-[30px] py-[40px] right-[-844px] rounded-[20px] top-0 w-[460px]" data-name="7">
      <div aria-hidden="true" className="absolute border border-[#343434] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Content8 />
      <div className="absolute bottom-[71px] right-[71px] size-px" data-name="task_alt">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d={svgPaths.p33a13e00} fill="url(#paint0_linear_1_4757)" id="task_alt" opacity="0" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4757" x1="0.172957" x2="1" y1="0.817922" y2="0.0918044">
              <stop stopColor="#6300B1" />
              <stop offset="1" stopColor="#8C01FA" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function CompCardCarousel() {
  return (
    <div className="h-[440px] overflow-clip relative shrink-0 w-[1732px]" data-name="Comp/Card Carousel 2">
      <Component />
      <Component1 />
      <Component2 />
      <Component3 />
      <Component4 />
      <Component5 />
      <Component6 />
    </div>
  );
}

function CardCarousel() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[72px] items-center left-0 top-1/2 w-[1732px]" data-name="Card Carousel">
      <Title />
      <CompCardCarousel />
    </div>
  );
}

function Section5() {
  return (
    <div className="absolute h-[964px] left-0 top-[4070px] w-[1732px]" data-name="Section 6">
      <GradientBgMove />
      <div className="absolute bottom-[-22.71px] flex h-[186.714px] items-center justify-center left-0 w-[1732px]">
        <div className="-scale-y-100 flex-none">
          <div className="bg-gradient-to-b from-[#030303] h-[186.714px] to-[rgba(0,0,0,0)] w-[1732px]" data-name="Gradient Bottom" />
        </div>
      </div>
      <div className="absolute bg-gradient-to-b from-[#030303] h-[186.714px] left-0 to-[rgba(0,0,0,0)] top-[-20px] w-[1732px]" data-name="Gradient Top" />
      <CardCarousel />
    </div>
  );
}

function StartBuilding001BgPng() {
  return (
    <div className="absolute bottom-[-56px] h-[616px] left-0 w-[1734px]" data-name="StartBuilding_001_BG.png">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgStartBuilding001BgPng} />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-center px-[36px] relative shrink-0" data-name="Heading 2">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[80px] text-center text-white tracking-[-0.8px] whitespace-nowrap">
        <p>
          <span className="leading-[92px]">{`Build Faster with Our `}</span>
          <span className="bg-clip-text leading-[92px] text-white" style={{ backgroundImage: "linear-gradient(18.9687deg, rgb(113, 77, 255) 0%, rgb(156, 131, 255) 59.615%, rgb(225, 81, 255) 77.97%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)", WebkitTextFillColor: "transparent" }}>
            Powerful API’s
          </span>
        </p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[705px] px-[49.19px] relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#c4c4c4] text-[20px] text-center whitespace-nowrap">
        <p className="leading-[24px]">Plug into secure, developer-friendly financial API’s and launch in days, not months</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0" data-name="Container">
      <Heading />
      <Container4 />
    </div>
  );
}

function Arrow2() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[4px] h-[20px] items-start justify-end leading-[0] overflow-clip relative shrink-0 text-[#f4f0ff] text-[14px] w-[14px] whitespace-nowrap" data-name="Arrow">
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
    </div>
  );
}

function Cta3() {
  return (
    <div className="relative rounded-[36px] shrink-0" data-name="CTA 1" style={{ backgroundImage: "linear-gradient(120.251deg, rgb(140, 1, 250) 2.9897%, rgb(0, 0, 0) 102.28%)" }}>
      <div className="content-stretch flex gap-[10px] items-start not-italic overflow-clip px-[24px] py-[16px] relative rounded-[inherit]">
        <p className="font-['Poppins:Regular',sans-serif] leading-[20px] relative shrink-0 text-[16px] text-center text-white uppercase">Start building</p>
        <Arrow2 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#440178] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Container2() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[32px] items-center justify-center left-[calc(50%+13px)] top-[160px]" data-name="Container">
      <Container3 />
      <Cta3 />
    </div>
  );
}

function Section4() {
  return (
    <div className="absolute h-[600px] left-0 overflow-clip top-[3470px] w-[1732px]" data-name="Section 5">
      <StartBuilding001BgPng />
      <Container2 />
    </div>
  );
}

function Content9() {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[16px] items-center not-italic relative shrink-0 text-center w-[1732px]" data-name="Content">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[80px] text-white tracking-[-0.8px] whitespace-nowrap">
        <p>
          <span className="leading-[normal]">{`Why `}</span>
          <span className="bg-clip-text font-['Poppins:SemiBold',sans-serif] leading-[normal] not-italic text-white" style={{ backgroundImage: "linear-gradient(50.0196deg, rgb(113, 77, 255) 0%, rgb(156, 131, 255) 59.615%, rgb(225, 81, 255) 77.97%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)", WebkitTextFillColor: "transparent" }}>
            UzOFin?
          </span>
        </p>
      </div>
      <p className="leading-[normal] relative shrink-0 text-[#c4c4c4] text-[20px] tracking-[0.4px] w-[1438px] whitespace-pre-wrap">Discover endless creativity with PromptVerse. Generate diverse content effortlessly using prompts. Stay updated with real-time trends, automate tasks, and extract insights from any document or URL. All within a sleek, futuristic design. Create more, effortlessly.</p>
    </div>
  );
}

function MdiArrowUp() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Unified Dashboard
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Manage banking, payments, and merchants in one place.
        </span>
      </p>
      <MdiArrowUp />
    </div>
  );
}

function Frame20() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame21 />
    </div>
  );
}

function MdiArrowUp1() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          AI-Driven Decisions
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Automate approvals, verification, and financial operations.
        </span>
      </p>
      <MdiArrowUp1 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame23 />
    </div>
  );
}

function MdiArrowUp2() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Unified Dashboard
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Manage banking, payments, and merchants in one place.
        </span>
      </p>
      <MdiArrowUp2 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame26 />
    </div>
  );
}

function MdiArrowUp3() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Write a attractive hero title for the following website
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          https://zeltalabs.com/
        </span>
      </p>
      <MdiArrowUp3 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame28 />
    </div>
  );
}

function MdiArrowUp4() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Multiple Pay Options
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Give your customers the flexibility to pay with various payment options
        </span>
      </p>
      <MdiArrowUp4 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame30 />
    </div>
  );
}

function MdiArrowUp5() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Automation At Its Finest
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Automate your entire payment process from authorization to settlement.
        </span>
      </p>
      <MdiArrowUp5 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame32 />
    </div>
  );
}

function MdiArrowUp6() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Transparent Pricing
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          The flexibility to pay with various payment options like cards, wallets, etc.
        </span>
      </p>
      <MdiArrowUp6 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame34 />
    </div>
  );
}

function MdiArrowUp7() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          AI Payment Gateway
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Make your customer checkout smooth, secure, and automatic with UzOFin
        </span>
      </p>
      <MdiArrowUp7 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame36 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="absolute content-stretch flex gap-[30px] items-start left-0 top-0">
      <Frame20 />
      <Frame24 />
      <Frame25 />
      <Frame27 />
      <Frame29 />
      <Frame31 />
      <Frame33 />
      <Frame35 />
    </div>
  );
}

function Frame89() {
  return (
    <div className="absolute h-[114px] left-px top-0 w-[1920px]">
      <Frame22 />
    </div>
  );
}

function MdiArrowUp8() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Stand With Security
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Encrypts your customer data and protects your business payments.
        </span>
      </p>
      <MdiArrowUp8 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame39 />
    </div>
  );
}

function MdiArrowUp9() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          AI Payment Gateway
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Make your customer checkout smooth, secure, and automatic with UzOFin
        </span>
      </p>
      <MdiArrowUp9 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame41 />
    </div>
  );
}

function MdiArrowUp10() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Multiple Pay Options
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Give your customers the flexibility to pay with various payment options
        </span>
      </p>
      <MdiArrowUp10 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame43 />
    </div>
  );
}

function MdiArrowUp11() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Automation At Its Finest
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Automate your entire payment process from authorization to settlement.
        </span>
      </p>
      <MdiArrowUp11 />
    </div>
  );
}

function Frame44() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame45 />
    </div>
  );
}

function MdiArrowUp12() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Transparent Pricing
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          The flexibility to pay with various payment options like cards, wallets, etc.
        </span>
      </p>
      <MdiArrowUp12 />
    </div>
  );
}

function Frame46() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame47 />
    </div>
  );
}

function MdiArrowUp13() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Developer-Friendly APIs
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Build, integrate, and launch faster.
        </span>
      </p>
      <MdiArrowUp13 />
    </div>
  );
}

function Frame48() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame49 />
    </div>
  );
}

function MdiArrowUp14() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Enterprise-Grade Security
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Bank-level encryption and compliance.
        </span>
      </p>
      <MdiArrowUp14 />
    </div>
  );
}

function Frame50() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame51 />
    </div>
  );
}

function MdiArrowUp15() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Developer-Friendly APIsite
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Build, integrate, and launch faster.
        </span>
      </p>
      <MdiArrowUp15 />
    </div>
  );
}

function Frame52() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame53 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="absolute content-stretch flex gap-[30px] items-start right-0 top-0">
      <Frame38 />
      <Frame40 />
      <Frame42 />
      <Frame44 />
      <Frame46 />
      <Frame48 />
      <Frame50 />
      <Frame52 />
    </div>
  );
}

function Frame90() {
  return (
    <div className="absolute h-[114px] left-0 top-[142px] w-[1920px]">
      <Frame37 />
    </div>
  );
}

function MdiArrowUp16() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          WAI-Driven Decisions
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          htAutomate approvals, verification, and financial operations.
        </span>
      </p>
      <MdiArrowUp16 />
    </div>
  );
}

function Frame55() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame56 />
    </div>
  );
}

function MdiArrowUp17() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Scalable Infrastructure
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Designed for startups to enterprises.
        </span>
      </p>
      <MdiArrowUp17 />
    </div>
  );
}

function Frame57() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame58 />
    </div>
  );
}

function MdiArrowUp18() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame60() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Enterprise-Grade Security
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Bank-level encryption and compliance.
        </span>
      </p>
      <MdiArrowUp18 />
    </div>
  );
}

function Frame59() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame60 />
    </div>
  );
}

function MdiArrowUp19() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame62() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Developer-Friendly APIsite
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Build, integrate, and launch faster.
        </span>
      </p>
      <MdiArrowUp19 />
    </div>
  );
}

function Frame61() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame62 />
    </div>
  );
}

function MdiArrowUp20() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame64() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Developer-Friendly APIsite
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Build, integrate, and launch faster.
        </span>
      </p>
      <MdiArrowUp20 />
    </div>
  );
}

function Frame63() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame64 />
    </div>
  );
}

function MdiArrowUp21() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame66() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Unified Dashboard
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Manage banking, payments, and merchants in one place.
        </span>
      </p>
      <MdiArrowUp21 />
    </div>
  );
}

function Frame65() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame66 />
    </div>
  );
}

function MdiArrowUp22() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame68() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          AI Payment Gateway
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          Make your customer checkout smooth, secure, and automatic with UzOFin
        </span>
      </p>
      <MdiArrowUp22 />
    </div>
  );
}

function Frame67() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame68 />
    </div>
  );
}

function MdiArrowUp23() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="mdi:arrow-up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="mdi:arrow-up">
          <path d={svgPaths.pc84f180} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, #030303)" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function Frame70() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-white">
        <span className="leading-[normal]">
          Transparent Pricing
          <br aria-hidden="true" />
        </span>
        <span className="bg-clip-text bg-gradient-to-r from-[#006bf1] leading-[normal] to-[#00a9db]" style={{ WebkitTextFillColor: "transparent" }}>
          The flexibility to pay with various payment options like cards, wallets, etc.
        </span>
      </p>
      <MdiArrowUp23 />
    </div>
  );
}

function Frame69() {
  return (
    <div className="bg-[#030303] content-stretch flex flex-col items-center justify-center overflow-clip px-[26px] py-[27px] relative rounded-[4px] shrink-0">
      <Frame70 />
    </div>
  );
}

function Frame54() {
  return (
    <div className="absolute content-stretch flex gap-[30px] items-start left-0 top-0">
      <Frame55 />
      <Frame57 />
      <Frame59 />
      <Frame61 />
      <Frame63 />
      <Frame65 />
      <Frame67 />
      <Frame69 />
    </div>
  );
}

function Frame91() {
  return (
    <div className="absolute h-[114px] left-0 top-[284px] w-[1920px]">
      <Frame54 />
    </div>
  );
}

function EndlessCroll() {
  return (
    <div className="h-[398px] overflow-clip relative shrink-0 w-[1920px]" data-name="endless croll">
      <Frame89 />
      <Frame90 />
      <Frame91 />
    </div>
  );
}

function Section7() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[64px] items-center left-1/2 py-[48px] top-0" data-name="Section 4">
      <Content9 />
      <EndlessCroll />
    </div>
  );
}

function Section3() {
  return (
    <div className="absolute h-[754px] left-0 top-[2716px] w-[1732px]" data-name="Section 4">
      <Section7 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute h-[132px] left-0 right-0 top-[0.41px]" data-name="Frame">
      <div className="absolute h-[132px] left-0 right-0 top-0" data-name="Rectangle" />
      <p className="absolute bg-clip-text font-['Poppins:Regular',sans-serif] leading-[132px] left-0 not-italic right-[37.17%] text-[101px] top-[-3px] whitespace-pre-wrap" style={{ backgroundImage: "linear-gradient(250.116deg, rgb(25, 251, 155) 8.0066%, rgb(140, 1, 250) 100%)", WebkitTextFillColor: "transparent" }}>
        11.5M+
      </p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute h-[159px] left-[3.51%] right-[3.51%] top-0" data-name="Frame">
      <Frame8 />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[27.3px] left-0 not-italic right-[37.17%] text-[#c4c4c4] text-[16px] top-[131.41px] uppercase whitespace-pre-wrap">Transactions processed monthly</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute h-[132px] left-0 right-0 top-[0.41px]" data-name="Frame">
      <div className="absolute h-[132px] left-0 right-0 top-0" data-name="Rectangle" />
      <p className="absolute bg-clip-text font-['Poppins:Regular',sans-serif] leading-[132px] left-0 not-italic right-[15.47%] text-[106px] top-[-3px] whitespace-pre-wrap" style={{ backgroundImage: "linear-gradient(240.05deg, rgb(0, 71, 255) 13.37%, rgb(0, 188, 212) 109.53%)", WebkitTextFillColor: "transparent" }}>
        99.9%
      </p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute h-[159px] left-[3.51%] right-[3.51%] top-[207px]" data-name="Frame">
      <Frame10 />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[27.3px] left-0 not-italic right-[22.83%] text-[#c4c4c4] text-[16px] top-[131.41px] uppercase whitespace-pre-wrap">Platform uptime and reliability</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute h-[132px] left-0 right-0 top-[0.41px]" data-name="Frame">
      <div className="absolute h-[132px] left-0 right-0 top-0" data-name="Rectangle" />
      <p className="absolute bg-clip-text font-['Poppins:Regular',sans-serif] leading-[0] left-0 not-italic right-[-16.98%] text-[0px] top-[-3px] whitespace-pre-wrap" style={{ backgroundImage: "linear-gradient(248.178deg, rgb(0, 255, 189) 5.8403%, rgb(2, 91, 140) 111.58%)", WebkitTextFillColor: "transparent" }}>
        <span className="leading-[132px] text-[110px]">{`70% `}</span>
        <span className="leading-[132px] text-[70px]">Faster</span>
      </p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute h-[159px] left-[3.51%] right-[3.51%] top-[414px]" data-name="Frame">
      <Frame12 />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[27.3px] left-0 not-italic right-[15.66%] text-[#c4c4c4] text-[16px] top-[131.41px] uppercase whitespace-pre-wrap">Merchant onboarding with AI automation</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute h-[573px] left-[63.16%] right-[-13.16%] top-0" data-name="Frame">
      <Frame7 />
      <Frame9 />
      <Frame11 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="absolute h-[573px] left-0 right-1/2 top-0" data-name="Frame">
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[46.2px] left-0 not-italic right-0 text-[38px] text-white top-[7.41px] tracking-[1px] whitespace-pre-wrap">Your Business Pays Are Now Faster and Secure</p>
    </div>
  );
}

function SpiralLine() {
  return (
    <div className="absolute left-[-55.87px] opacity-75 size-[590px] top-[135.41px]" data-name="Spiral Line">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[526.786px] left-1/2 rounded-[100px] top-1/2 w-[500px]" data-name="IMAGE">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[100px]">
          <img alt="" className="absolute h-[114.79%] left-[-13.05%] max-w-none top-[-8.03%] w-[121.05%]" src={imgImage} />
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute h-[653px] left-0 right-0 top-0" data-name="Frame">
      <Frame6 />
      <Frame13 />
      <SpiralLine />
    </div>
  );
}

function Frame17() {
  return (
    <div className="absolute h-[63px] left-[8.91%] right-[14.21%] top-[212.59px]" data-name="Frame">
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[28px] left-[3.62%] not-italic right-[63.04%] text-[28px] text-white top-[-3.59px] whitespace-pre-wrap">3,969</p>
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[27.3px] left-0 not-italic right-[17.03%] text-[#c4c4c4] text-[16px] top-[35.41px] uppercase whitespace-pre-wrap">Transactions per second</p>
      <div className="absolute h-[4.471px] left-0 right-[98.45%] top-[0.41px]" data-name=".">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.26888 4.4707">
          <path d={svgPaths.p111a1600} fill="var(--fill-0, #1FCFF1)" id="." />
        </svg>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="absolute h-[33px] left-[8.91%] right-[14.21%] top-[32px]" data-name="Frame">
      <div className="absolute h-[33px] left-0 right-0 top-0" data-name="Rectangle" />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[33.04px] left-[6.16%] not-italic right-[35.14%] text-[28px] text-white top-[-1px] whitespace-pre-wrap">AI Banking</p>
    </div>
  );
}

function Frame16() {
  return (
    <div className="absolute h-[308px] left-[2.63%] right-[50.13%] top-[-1.59px]" data-name="Frame">
      <div className="absolute bg-[rgba(3,3,3,0.3)] h-[308px] left-0 right-[2.79%] rounded-[24px] top-0" data-name="Rectangle" />
      <div className="absolute bg-[#1fcff1] h-[33px] left-[8.36%] right-[91.09%] top-[31.59px]" data-name="Rectangle" />
      <Frame17 />
      <Frame18 />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[27.3px] left-[8.91%] not-italic right-[-4.46%] text-[#c4c4c4] text-[17px] top-[80px] whitespace-pre-wrap">Smart, automated digital banking for businesses. Instant onboarding, intelligent insights, and real-time account operations.</p>
    </div>
  );
}

function Frame71() {
  return (
    <div className="absolute h-[63px] left-[9.41%] right-[9.41%] top-[239.59px]" data-name="Frame">
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[28px] left-[3.62%] not-italic right-[73.55%] text-[25px] text-white top-[-3.59px] whitespace-pre-wrap">1,675</p>
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[27.3px] left-0 not-italic right-[46.74%] text-[#c4c4c4] text-[16px] top-[35.41px] uppercase whitespace-pre-wrap">Validator nodes</p>
      <div className="absolute h-[4.471px] left-0 right-[98.45%] top-[0.41px]" data-name=".">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.26888 4.4707">
          <path d={svgPaths.p111a1600} fill="var(--fill-0, #1FCFF1)" id="." />
        </svg>
      </div>
    </div>
  );
}

function Frame72() {
  return (
    <div className="absolute h-[33px] left-[9.41%] right-0 top-[32px]" data-name="Frame">
      <div className="absolute h-[33px] left-0 right-0 top-0" data-name="Rectangle" />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[33.04px] left-[6.16%] not-italic right-[29.35%] text-[28px] text-white top-[-1px] whitespace-pre-wrap">Payments</p>
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute h-[335px] left-[55.13%] right-[0.13%] top-[-79.59px]" data-name="Frame">
      <div className="absolute backdrop-blur-[10px] bg-[rgba(3,3,3,0.3)] h-[335px] left-0 right-[-13.53%] rounded-[24px] top-0" data-name="Rectangle" />
      <div className="absolute bg-[#ffd512] h-[33px] left-[8.82%] right-[90.59%] top-[31.59px]" data-name="Rectangle" />
      <Frame71 />
      <Frame72 />
      <p className="absolute font-['Poppins:Regular',sans-serif] h-[200px] leading-[27.3px] left-[9.41%] not-italic right-0 text-[#c4c4c4] text-[18px] top-[75px] whitespace-pre-wrap">
        Fast, secure, and scalable payment infrastructure.
        <br aria-hidden="true" />
        Send and receive money globally with ease.
      </p>
    </div>
  );
}

function Frame74() {
  return (
    <div className="absolute h-[63px] left-[9.41%] right-[9.41%] top-[239.59px]" data-name="Frame">
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[28px] left-[3.62%] not-italic right-[24.28%] text-[26px] text-white top-[-3.59px] whitespace-pre-wrap">163,077,581,394</p>
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[27.3px] left-0 not-italic right-[35.87%] text-[#c4c4c4] text-[16px] top-[35.41px] uppercase whitespace-pre-wrap">Total transactions</p>
      <div className="absolute h-[4.471px] left-0 right-[98.45%] top-[0.41px]" data-name=".">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.38188 4.4707">
          <path d={svgPaths.p2b4ffa00} fill="var(--fill-0, #1FCFF1)" id="." />
        </svg>
      </div>
    </div>
  );
}

function Frame75() {
  return (
    <div className="absolute h-[33px] left-[9.41%] right-[9.41%] top-[32px]" data-name="Frame">
      <div className="absolute h-[33px] left-0 right-0 top-0" data-name="Rectangle" />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[33.04px] left-[6.16%] not-italic right-[43.12%] text-[28px] text-white top-[-1px] whitespace-pre-wrap">Payouts</p>
    </div>
  );
}

function Frame73() {
  return (
    <div className="absolute h-[335px] left-[2.63%] right-[51.45%] top-[346.41px]" data-name="Frame">
      <div className="absolute backdrop-blur-[10px] bg-[rgba(3,3,3,0.3)] h-[335px] left-0 right-0 rounded-[24px] top-0" data-name="Rectangle" />
      <div className="absolute bg-[#9945ff] h-[33px] left-[8.82%] right-[90.59%] top-[31.59px]" data-name="Rectangle" />
      <Frame74 />
      <Frame75 />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[27.3px] left-[9.41%] not-italic right-[13.24%] text-[#c4c4c4] text-[18px] top-[75px] whitespace-pre-wrap">
        Bulk, automated payouts built for high-volume businesses.
        <br aria-hidden="true" />
        Reliable, trackable, and lightning-fast disbursements.
      </p>
    </div>
  );
}

function Frame77() {
  return (
    <div className="absolute font-['Poppins:Regular',sans-serif] h-[63px] left-[9.41%] not-italic right-[9.41%] top-[266.59px] whitespace-pre-wrap" data-name="Frame">
      <p className="absolute leading-[28px] left-[-0.11%] right-[75.53%] text-[26px] text-white top-[-3.59px]">100%</p>
      <p className="absolute leading-[27.3px] left-0 right-[23.41%] text-[#c4c4c4] text-[16px] top-[35.41px] uppercase">On-time merchant Onboard</p>
    </div>
  );
}

function Frame78() {
  return (
    <div className="absolute h-[33px] left-[9.41%] right-[9.41%] top-[32px]" data-name="Frame">
      <div className="absolute h-[33px] left-0 right-0 top-0" data-name="Rectangle" />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[33.04px] left-[6.16%] not-italic right-[-21.38%] text-[28px] text-white top-[-1px] whitespace-pre-wrap">Merchant Onboarding</p>
    </div>
  );
}

function Frame76() {
  return (
    <div className="absolute h-[362px] left-[55.13%] right-[-5.92%] top-[295.41px]" data-name="Frame">
      <div className="absolute backdrop-blur-[10px] bg-[rgba(3,3,3,0.3)] h-[362px] left-0 right-0 rounded-[24px] top-0" data-name="Rectangle" />
      <div className="absolute bg-[#19fb9b] h-[33px] left-[8.82%] right-[90.59%] top-[31.59px]" data-name="Rectangle" />
      <Frame77 />
      <Frame78 />
      <p className="absolute font-['Poppins:Regular',sans-serif] h-[121px] leading-[27.3px] left-[9.33%] not-italic right-[-2.85%] text-[#c4c4c4] text-[18px] top-[75px] whitespace-pre-wrap">Frictionless onboarding for merchants at any scale. Automated KYC, verification, and risk assessments—done in minutes.</p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute h-[659px] left-[38.71%] right-0 top-0" data-name="Frame">
      <Frame16 />
      <Frame19 />
      <Frame73 />
      <Frame76 />
    </div>
  );
}

function Frame79() {
  return (
    <div className="absolute h-[116px] left-0 right-[72.58%] top-[130px]" data-name="Frame">
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[46.2px] left-0 not-italic right-[-3.24%] text-[40px] text-white top-[-2.59px] tracking-[1px] whitespace-pre-wrap">Our Intelligent Financial Suite</p>
      <div className="absolute h-[4.471px] left-[0.47%] right-[98.27%] top-[109.94px]" data-name=".">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.26888 4.4707">
          <path d={svgPaths.p22286200} fill="var(--fill-0, #1FCFF1)" id="." />
        </svg>
      </div>
      <p className="absolute capitalize font-['Poppins:Regular',sans-serif] leading-[26px] left-[2.94%] not-italic right-[-19.41%] text-[#c4c4c4] text-[16px] top-[100.41px] whitespace-pre-wrap">Tools that accelerate every step of your financial workflow.</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute h-[659px] left-[1.75%] right-[-10.53%] top-[851px]" data-name="Frame">
      <Frame15 />
      <Frame79 />
    </div>
  );
}

function Frame() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[1440px] left-1/2 top-[calc(50%+10px)] w-[1135.411px]" data-name="Frame">
      <Frame5 />
      <Frame14 />
    </div>
  );
}

function Section2() {
  return (
    <div className="absolute h-[1800px] left-0 top-[916px] w-[1732px]" data-name="Section 3">
      <div className="absolute h-[1591.406px] left-[4.65px] top-0 w-[1722.697px]" data-name="IMAGE">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
      <Frame />
    </div>
  );
}

function FrameR() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.72)] h-[660px] left-[1132px] overflow-clip top-0 w-[600px]" data-name="Frame R">
      <div className="absolute h-[1600px] left-0 right-[-164.43%] top-[-428px]" data-name="IMAGE R">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageR} />
      </div>
    </div>
  );
}

function FrameL() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] h-[660px] left-0 overflow-clip top-0 w-[735px]" data-name="Frame L">
      <div className="absolute h-[1529px] left-[-100.27%] right-[-10.02%] top-[-456px]" data-name="IMAGE L">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageR} />
      </div>
    </div>
  );
}

function Frame80() {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:Regular',sans-serif] h-[293px] items-center justify-between not-italic relative shrink-0 text-center w-full whitespace-pre-wrap">
      <p className="leading-[0] min-w-full relative shrink-0 text-[64px] text-white tracking-[1px] w-[min-content]">
        <span className="leading-[normal]">{`AI-powered `}</span>
        <span className="bg-clip-text bg-gradient-to-r font-['Poppins:Medium',sans-serif] from-[#00fff3] leading-[normal] to-[#ab5eff]" style={{ WebkitTextFillColor: "transparent" }}>{`Banking & Payment Solutions`}</span>
        <span className="leading-[normal]">{` built for Modern Businesses`}</span>
      </p>
      <p className="leading-[normal] relative shrink-0 text-[#c4c4c4] text-[22px] tracking-[0.44px] w-[995px]">UzOfin brings intelligent automation, real-time payments, and seamless financial operations together so you can scale without friction.</p>
    </div>
  );
}

function Arrow3() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[4px] h-[20px] items-start justify-end leading-[0] overflow-clip relative shrink-0 text-[#f4f0ff] text-[14px] w-[14px] whitespace-nowrap" data-name="Arrow">
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
    </div>
  );
}

function Cta5() {
  return (
    <div className="relative rounded-[36px] shrink-0" data-name="CTA 1" style={{ backgroundImage: "linear-gradient(120.251deg, rgb(140, 1, 250) 2.9897%, rgb(0, 0, 0) 102.28%)" }}>
      <div className="content-stretch flex gap-[10px] items-start not-italic overflow-clip px-[24px] py-[16px] relative rounded-[inherit]">
        <p className="font-['Poppins:Regular',sans-serif] leading-[20px] relative shrink-0 text-[16px] text-center text-white uppercase">Start building</p>
        <Arrow3 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#440178] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Arrow4() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[4px] h-[20px] items-start justify-end leading-[0] overflow-clip relative shrink-0 text-[#f4f0ff] text-[14px] w-[14px] whitespace-nowrap" data-name="Arrow">
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
    </div>
  );
}

function Cta6() {
  return (
    <div className="relative rounded-[36px] shrink-0" data-name="CTA 2">
      <div className="content-stretch flex gap-[10px] items-start not-italic overflow-clip px-[24px] py-[16px] relative rounded-[inherit]">
        <p className="font-['Poppins:Regular',sans-serif] leading-[20px] relative shrink-0 text-[16px] text-center text-white uppercase">Read Docs</p>
        <Arrow4 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ba9cff] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Cta4() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-name="CTA">
      <Cta5 />
      <Cta6 />
    </div>
  );
}

function Content10() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[48px] h-[394px] items-center left-[142px] top-[250px] w-[1450px]" data-name="Content">
      <Frame80 />
      <Cta4 />
    </div>
  );
}

function Logo1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] relative" data-name="Logo">
      <div className="col-1 flex h-[22.773px] items-center justify-center ml-[94.8px] mt-[3.18px] relative row-1 w-[19.201px]">
        <div className="-scale-y-100 flex-none h-[22.773px] rotate-180 w-[19.201px]">
          <div className="relative size-full" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2007 22.7727">
              <path d={svgPaths.p2d394f80} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="col-1 flex h-[5.942px] items-center justify-center ml-[50.85px] mt-0 relative row-1 w-[6.626px]">
        <div className="-scale-y-100 flex-none h-[5.942px] rotate-180 w-[6.626px]">
          <div className="relative size-full" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.6265 5.94205">
              <path d={svgPaths.p15ecb400} fill="url(#paint0_linear_1_2349)" id="Vector" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2349" x1="3.31325" x2="3.31325" y1="5.94205" y2="0">
                  <stop offset="0.100962" stopColor="#320F4F" />
                  <stop offset="1" stopColor="#38C0EE" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
      <div className="col-1 flex h-[17.924px] items-center justify-center ml-[77.95px] mt-[7.8px] relative row-1 w-[14.142px]">
        <div className="-scale-y-100 flex-none h-[17.924px] rotate-180 w-[14.142px]">
          <div className="relative size-full" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1424 17.9238">
              <path d={svgPaths.p3e561e80} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="col-1 flex h-[27.719px] items-center justify-center ml-[50.28px] mt-[0.59px] relative row-1 w-[26.308px]">
        <div className="-scale-y-100 flex-none h-[27.719px] rotate-180 w-[26.308px]">
          <div className="relative size-full" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.3077 27.7192">
              <path d={svgPaths.p30a6f580} fill="url(#paint0_linear_1_7968)" id="Vector" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_7968" x1="13.1538" x2="13.1538" y1="27.7192" y2="0">
                  <stop stopColor="#37CCF7" />
                  <stop offset="1" stopColor="#39105E" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 col-1 flex items-center justify-center ml-[24.91px] mt-[12.1px] relative row-1 w-[49.825px]">
        <div className="-scale-y-100 flex-none h-[8px] rotate-180 w-[49.825px]">
          <p className="font-['MuseoModerno:Black',sans-serif] font-black leading-[7.808px] relative text-[27.329px] text-center text-white tracking-[0.9565px] w-full whitespace-pre-wrap">FiN</p>
        </div>
      </div>
    </div>
  );
}

function UzoFinLogoSource1() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[114px]" data-name="UzoFin Logo - Source">
      <div className="flex items-center justify-center leading-[0] relative shrink-0">
        <div className="-scale-y-100 flex-none rotate-180">
          <Logo1 />
        </div>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-full not-italic relative shrink-0 text-[#a4a6af] text-[7.808px] tracking-[0.7808px] w-[min-content] whitespace-pre-wrap">Connect. Control. Comply</p>
    </div>
  );
}

function Nav() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Nav">
      <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#f4f4f4] text-[16px] text-center">AI Banking</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_1_3687)" id="Icon">
          <g id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p3f361000} fill="var(--fill-0, #C4C4C4)" fillOpacity="0.8" fillRule="evenodd" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_1_3687">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Nav1() {
  return (
    <div className="content-stretch flex items-center pt-[2px] relative shrink-0" data-name="Nav">
      <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-[rgba(196,196,196,0.8)] text-center">Payments</p>
      <Icon />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_1_3687)" id="Icon">
          <g id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p3f361000} fill="var(--fill-0, #C4C4C4)" fillOpacity="0.8" fillRule="evenodd" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_1_3687">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Nav2() {
  return (
    <div className="content-stretch flex items-center pt-[2px] relative shrink-0" data-name="Nav">
      <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-[rgba(196,196,196,0.8)] text-center">Payouts</p>
      <Icon1 />
    </div>
  );
}

function Nav3() {
  return (
    <button className="content-stretch cursor-pointer flex items-center pt-[2px] relative shrink-0" data-name="Nav">
      <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-[rgba(196,196,196,0.8)] text-center">Support</p>
    </button>
  );
}

function NavBar() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-name="Nav bar">
      <Nav />
      <Nav1 />
      <Nav2 />
      <Nav3 />
    </div>
  );
}

function Arrow5() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[4px] h-[20px] items-start justify-end leading-[0] overflow-clip relative shrink-0 text-[#f4f0ff] text-[14px] w-[14px] whitespace-nowrap" data-name="Arrow">
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[20px]">→</p>
      </div>
    </div>
  );
}

function Cta7() {
  return (
    <div className="relative rounded-[36px] shrink-0" data-name="CTA 1" style={{ backgroundImage: "linear-gradient(120.251deg, rgb(140, 1, 250) 2.9897%, rgb(0, 0, 0) 102.28%)" }}>
      <div className="content-stretch flex gap-[10px] items-start not-italic overflow-clip px-[24px] py-[16px] relative rounded-[inherit]">
        <p className="font-['Poppins:Regular',sans-serif] leading-[20px] relative shrink-0 text-[16px] text-center text-white uppercase">Start building</p>
        <Arrow5 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#440178] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Header() {
  return (
    <div className="bg-[rgba(3,3,3,0.5)] content-stretch flex h-[100px] items-center justify-between pointer-events-auto px-[146px] py-[20px] sticky top-0" data-name="Header">
      <UzoFinLogoSource1 />
      <NavBar />
      <Cta7 />
    </div>
  );
}

function Section() {
  return (
    <div className="absolute h-[720px] left-0 right-0 top-0" data-name="Section 1">
      <FrameR />
      <FrameL />
      <div className="absolute h-[256.31px] left-[57.69px] top-[386.69px] w-[1485.751px]">
        <div className="absolute inset-[-78.03%_-13.46%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1885.75 656.31">
            <g filter="url(#filter0_f_1_4490)" id="Ellipse 2">
              <ellipse cx="942.876" cy="328.155" fill="var(--fill-0, #030303)" fillOpacity="0.5" rx="742.876" ry="128.155" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="656.31" id="filter0_f_1_4490" width="1885.75" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_1_4490" stdDeviation="100" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <Content10 />
      <div className="absolute h-[720px] inset-0 pointer-events-none">
        <Header />
      </div>
    </div>
  );
}

function Frame82() {
  return (
    <div className="h-[37.188px] relative shrink-0 w-[113.362px]">
      <div className="absolute h-[37.188px] left-0 top-0 w-[113.362px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
    </div>
  );
}

function Frame83() {
  return (
    <div className="h-[37px] relative shrink-0 w-[141px]">
      <div className="absolute h-[37px] left-0 top-0 w-[141px]" data-name="image 3">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
      </div>
    </div>
  );
}

function Frame84() {
  return (
    <div className="h-[38px] relative shrink-0 w-[115px]">
      <div className="absolute h-[24px] left-[-4.18px] top-[7.41px] w-[124px]" data-name="image 4">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
      </div>
    </div>
  );
}

function Frame85() {
  return (
    <div className="h-[38px] relative shrink-0 w-[114px]">
      <div className="absolute h-[44px] left-[8.82px] top-[-2.59px] w-[96px]" data-name="image 5">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage5} />
      </div>
    </div>
  );
}

function Frame86() {
  return (
    <div className="h-[38px] relative shrink-0 w-[114px]">
      <div className="absolute h-[31px] left-[7.82px] top-[3.41px] w-[99px]" data-name="image 6">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6} />
      </div>
    </div>
  );
}

function Frame87() {
  return (
    <div className="h-[38px] relative shrink-0 w-[115px]">
      <div className="absolute h-[22px] left-[5.2px] top-[8.41px] w-[105.233px]" data-name="image 7">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage7} />
      </div>
    </div>
  );
}

function Frame88() {
  return (
    <div className="h-[38px] relative shrink-0 w-[157px]">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[27px] left-1/2 top-1/2 w-[157px]" data-name="image 8">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage8} />
      </div>
    </div>
  );
}

function Frame81() {
  return (
    <div className="content-stretch flex gap-[96px] items-start justify-center opacity-80 relative shrink-0 w-full" data-name="Frame">
      <Frame82 />
      <Frame83 />
      <Frame84 />
      <Frame85 />
      <Frame86 />
      <Frame87 />
      <Frame88 />
    </div>
  );
}

function Section1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32px] items-center left-0 py-[48px] top-[720px] w-[1732px]" data-name="Section 2">
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#37ccf7] text-[20px] text-center tracking-[1px] uppercase">Powering tools and integration for companies around the world</p>
      <Frame81 />
    </div>
  );
}

export default function UzoFinSite() {
  return (
    <div className="bg-[#030303] relative shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] size-full" data-name="UzoFin site">
      <Footer />
      <Section6 />
      <Section5 />
      <Section4 />
      <Section3 />
      <Section2 />
      <Section />
      <Section1 />
    </div>
  );
}