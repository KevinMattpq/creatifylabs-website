import Image from "next/image";
import ScrollReveal from "@/app/components/ui/ScrollReveal";

type ProjectGalleryProps = {
  images: string[];
  name: string;
  previewAlt: string;
};

export default function ProjectGallery({ images, name, previewAlt }: ProjectGalleryProps) {
  return (
    <div className="mt-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {images.map((src, i) => (
          <ScrollReveal
            key={`${src}-${i}`}
            delay={i * 0.06}
            duration={0.5}
            threshold={0.15}
            className="relative aspect-square overflow-hidden rounded-3xl border-2 border-foreground bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-[8px_8px_0_0_var(--brand)]"
          >
            <Image
              src={src}
              alt={`${name} ${previewAlt} ${i + 1}`}
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover"
            />
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}