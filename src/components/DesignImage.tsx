import { useState, type ImgHTMLAttributes } from 'react'
import { imageSizes } from './imageSizes'

// Resized JPEG copies (see scripts/resize-images.sh) let each screen download a right-sized photo.
function responsiveSource(src: string | undefined) {
  const name = src?.match(/^\/assets\/([^/]+)\.png$/)?.[1]
  const widths = name ? imageSizes[name] : undefined
  if (!name || !widths) return {}
  return {
    srcSet: widths.map((w) => `/assets/sized/${name}-${w}.jpg ${w}w`).join(', '),
    sizes: '100vw',
    // Fallback src points at the largest resized copy, not the original PNG.
    src: `/assets/sized/${name}-${widths[widths.length - 1]}.jpg`,
  }
}

export default function DesignImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className={`${props.className ?? ''} grid place-items-center bg-[#d9cab7] p-2 text-center text-sm text-[#2d2926]`}>Image unavailable</span>
  return <img {...props} {...responsiveSource(props.src)} decoding="async" onError={() => setFailed(true)} />
}
