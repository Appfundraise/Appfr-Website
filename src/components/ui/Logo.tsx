/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

type Props = {
  className?: string;
  height?: number;
  href?: string | null;
};

/**
 * The official AppFR logo. Always rendered from a single asset
 * (/public/brand/appfr-logo.png) at its native aspect ratio
 * so it is never stretched, recoloured or restyled.
 */
export function Logo({ className = "", height = 32, href = "/" }: Props) {
  const img = (
    <img
      src="/brand/appfr-logo.png"
      alt="AppFR"
      width={Math.round((312 / 92) * height)}
      height={height}
      style={{ height, width: "auto" }}
      draggable={false}
      className="select-none"
    />
  );
  if (href === null) return <span className={className}>{img}</span>;
  return (
    <Link href={href} aria-label="AppFR — home" className={`inline-flex items-center ${className}`}>
      {img}
    </Link>
  );
}