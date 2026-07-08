"use client"
import { useState } from "react"
import Image from "next/image"

type Props = {
  src: string
  alt: string
  fallbackSrc: string // e.g. '/images/fallback.png'
  width?: number
  height?: number
  className?: string
}

export default function ImageWithFallback({
  src,
  alt,
  fallbackSrc,
  ...rest
}: Props) {
  const [imgSrc, setImgSrc] = useState(src)

  return (
    <Image
      {...rest}
      src={imgSrc}
      alt={alt}
      onError={() => setImgSrc(fallbackSrc)} // Switch to fallback on error
    />
  )
}
