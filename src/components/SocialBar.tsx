import { topSocialLinks } from '../data/socialLinks';

export function SocialBar() {
  return (
    <div className="px-3 pb-4 md:px-4">
      <div className="mx-auto flex w-fit flex-wrap items-center justify-center gap-3 rounded-full border border-[#BDB8AB] bg-[#FFFFFFCC] px-5 py-2">
        <span className="text-[16px] text-[rgba(78,69,45,0.8)]">мы в соцсетях</span>
        <div className="flex items-center gap-2">
          {topSocialLinks.map((item) => (
            <a key={item.label} href={item.href} className="link-hover inline-flex" aria-label={item.label}>
              <img src={item.icon} alt={item.label} className="h-[27.45px] w-[27.45px]" />
            </a>
          ))}
        </div>
        <a href="#subscribe" className="link-hover text-[16px] text-[rgba(78,69,45,0.8)]">
          подпишись
        </a>
      </div>
    </div>
  );
}
