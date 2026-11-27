import Image, { StaticImageData } from "next/image";
import { cn } from "@/lib/cn";
interface ImageFooterProps {
  src: string | StaticImageData;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  fill?:boolean;
}
export default function Images({
  src,
  alt,
  className,
  width,
  height,
  fill=false,
}: ImageFooterProps) {
  const baseClasses = "flex justify-center items-center p-4 rounded-md";

  return (
    <div className={cn(baseClasses, className)}>
      {fill ? (
        <Image src={src} alt={alt} quality={100} fill className="object-cover" />
      ):(
        <Image src={src} alt={alt} quality={100} width={width} height={height} />
      )}
    </div>
  );
}
