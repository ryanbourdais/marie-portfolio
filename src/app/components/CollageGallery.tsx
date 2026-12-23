import Image from 'next/image'
import { cn } from '@/lib/utils'

interface CollageGalleryProps {
  images: { url: string; alt: string }[]
  onImageClick: (index: number) => void
}

// Each block of five images is ordered: large, tall, short, short, tall
const BLOCK_SIZE = 5

export function CollageGallery({ images, onImageClick }: CollageGalleryProps) {
  const tile = (index: number, className: string) => (
    <figure
      key={index}
      className={cn("group relative cursor-zoom-in overflow-hidden rounded-lg bg-gray-100", className)}
      onClick={() => onImageClick(index)}
    >
      <Image
        src={images[index].url}
        alt={images[index].alt}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </figure>
  )

  const blockCount = Math.floor(images.length / BLOCK_SIZE)
  const leftovers = images.slice(blockCount * BLOCK_SIZE)

  return (
    <div className="space-y-3 md:space-y-4">
      {Array.from({ length: blockCount }, (_, block) => {
        const start = block * BLOCK_SIZE
        // On desktop the large image moves: left, right, then center
        const position = block % 3
        return (
          <div key={block} className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {tile(start, cn("col-span-2 aspect-[10/11]", position === 1 && "md:order-last"))}
            <div className={cn("flex flex-col gap-3 md:gap-4 aspect-[5/11] md:aspect-auto", position === 2 && "md:order-first")}>
              {tile(start + 1, "flex-[3]")}
              {tile(start + 2, "flex-[2]")}
            </div>
            <div className="flex flex-col gap-3 md:gap-4 aspect-[5/11] md:aspect-auto">
              {tile(start + 3, "flex-[2]")}
              {tile(start + 4, "flex-[3]")}
            </div>
          </div>
        )
      })}
      {leftovers.length > 0 && (
        <div className={cn("grid grid-cols-2 gap-3 md:gap-4", leftovers.length === 3 ? "md:grid-cols-3" : leftovers.length === 4 && "md:grid-cols-4")}>
          {leftovers.map((_, i) => tile(
            blockCount * BLOCK_SIZE + i,
            // With an odd count, the first image spans the full width on phones
            i === 0 && leftovers.length % 2 === 1
              ? cn("col-span-2 aspect-[10/11]", leftovers.length === 3 && "md:col-span-1 md:aspect-[3/4]")
              : "aspect-[3/4]"
          ))}
        </div>
      )}
    </div>
  )
}
