import Link from 'next/link';

/** Trims the white margin around an uploaded Cloudinary logo so it reads at header size. */
function fitLogo(url: string) {
  return url.includes('res.cloudinary.com') && url.includes('/image/upload/v')
    ? url.replace('/image/upload/', '/image/upload/e_trim:10/c_scale,h_160/')
    : url;
}

export default function Logo({ light = false, logoUrl }: { light?: boolean; logoUrl?: string }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="MachineGate home">
      {logoUrl ? (
        <span className="flex items-center rounded-[3px] bg-white px-2 py-1 shadow-[0_0_0_1px_rgba(15,20,24,0.06)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fitLogo(logoUrl)} alt="MachineGate" className="h-9 w-auto" />
        </span>
      ) : (
        <>
          <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden>
            <rect width="40" height="40" className={light ? 'fill-white' : 'fill-ink'} />
            <path d="M9 31V9h6l5 9 5-9h6v22h-5V18l-6 10-6-10v13z" className={light ? 'fill-ink' : 'fill-white'} />
            <rect x="9" y="33" width="22" height="2" className="fill-signal" />
          </svg>
          <span className="flex flex-col leading-none">
            <span className={`font-heading text-[19px] font-semibold tracking-[-0.03em] ${light ? 'text-white' : 'text-ink'}`}>
              MachineGate
            </span>
            <span className={`mt-1 font-mono text-[9px] uppercase tracking-[0.28em] ${light ? 'text-white/60' : 'text-steel'}`}>
              Sourcing · Qingdao, China
            </span>
          </span>
        </>
      )}
    </Link>
  );
}
