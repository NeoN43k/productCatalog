import { useState } from "react"

type ProductImageProps = {
  src: string
  className: string
}

export default function ProductImage({ src, className }: ProductImageProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null)

  if (failedSource === src) {
    return <div className={`${className} product-image-fallback`}>Фото недоступно</div>
  }

  return (
    <img
      className={className}
      src={src}
      alt=""
      onError={() => setFailedSource(src)}
    />
  )
}
