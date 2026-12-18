import Image from "next/image";
import Link from "next/link";

type BrandProps = {
  href?: string;
  inverse?: boolean;
};

export default function Brand({ href = "/", inverse = false }: BrandProps) {
  return (
    <Link href={href} className={`inline-flex items-center gap-[10px] rounded text-[24px] leading-none font-bold tracking-[-0.045em] focus-visible:outline-2 focus-visible:outline-offset-4 ${inverse ? "text-white focus-visible:outline-ride-lime" : "text-ride-forest focus-visible:outline-ride-forest"}`}>
      <Image
        src="/images/bus-mark.png"
        width={inverse ? 36 : 40}
        height={inverse ? 36 : 40}
        alt=""
        loading="eager"
        unoptimized
        className={inverse ? "filter-[url(#swiftride-inverse-mark)]" : undefined}
      />
      SwiftRide
    </Link>
  );
}
