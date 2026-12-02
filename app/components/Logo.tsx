import Link from 'next/link';
import Image from 'next/image';

type LogoProps = {
  height?: number;
};

export default function Logo({ height = 40 }: LogoProps) {
  return (
    <Link href="/" aria-label="Subsitu home" className="inline-flex flex-shrink-0 items-center">
      <Image
        src="/subsitu-logo.svg"
        alt="Subsitu"
        height={height}
        width={Math.round((height * 232) / 64)}
        priority
      />
    </Link>
  );
}
