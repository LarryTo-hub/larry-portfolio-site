"use client";

import Image from "next/image";
import { useState } from "react";

type SmartImageProps = {
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
};

export default function SmartImage({
  src,
  fallbackSrc,
  alt,
  className,
  fill,
  width,
  height,
  sizes,
}: SmartImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  return (
    <Image
      src={currentSrc}
      alt={alt}
      className={className}
      fill={fill}
      width={width}
      height={height}
      sizes={sizes}
      onError={() => setCurrentSrc(fallbackSrc)}
    />
  );
}
