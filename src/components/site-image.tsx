import Image from "next/image";

type SiteImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  fit?: "cover" | "contain";
};

export function SiteImage({ src, alt, sizes, priority, className, fit = "cover" }: SiteImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`${fit === "contain" ? "object-contain" : "object-cover"} ${className ?? ""}`}
    />
  );
}
