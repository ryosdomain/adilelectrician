'use client'

export default function ProductImage({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      width={720}
      height={480}
      className="absolute inset-0 size-full object-cover"
      onError={(event) => { event.currentTarget.hidden = true }}
    />
  )
}