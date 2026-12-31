import Image from "next/image";

// Real project work arranged as a cutout collage over geometric shapes,
// in the same visual language as the Communicator Awards photo.
const pieces = [
  {
    src: "/worldcup3.png",
    alt: "FamilySearch World Cup campaign post",
    className: "left-0 top-[34%] w-[38%] -rotate-6 z-10",
    delay: "0s",
  },
  {
    src: "/mmm1.png",
    alt: "Allegro by Alo — Communicator Awards winner post",
    className: "left-[22%] top-[4%] w-[50%] -rotate-3 z-20",
    delay: "0.6s",
  },
  {
    src: "/social-video1.png",
    alt: "Social media reel editing",
    className: "right-[4%] top-[22%] w-[38%] rotate-6 z-30",
    delay: "1.2s",
  },
  {
    src: "/honorTheirMemory.png",
    alt: "Honor Their Memory landing page",
    className: "bottom-0 left-[26%] w-[48%] z-40",
    delay: "1.8s",
  },
];

export default function HeroCollage() {
  return (
    // Size container: the square collage always fits inside the space it's given
    <div className="absolute inset-0 [container-type:size]">
      <div className="relative mx-auto aspect-square w-[min(100cqw,100cqh)]">
        {/* Geometric shapes */}
        <div aria-hidden className="absolute right-[6%] top-0 aspect-square w-[20%] rounded-full bg-brand" />
        <div aria-hidden className="shape-triangle absolute bottom-[8%] left-[2%] aspect-square w-[14%] bg-foreground" />
        <div aria-hidden className="absolute bottom-[20%] right-[2%] aspect-square w-[12%] rotate-12 border-[6px] border-foreground" />

        {/* Small yellow accents, placed in the gaps around the work */}
        <div aria-hidden className="absolute left-[8%] top-[14%] z-50 aspect-square w-[6%] rounded-full bg-accent animate-float" style={{ animationDelay: "0.4s", animationDuration: "5s" }} />
        <div aria-hidden className="absolute bottom-[2%] left-[17%] z-50 aspect-square w-[6%] animate-float" style={{ animationDelay: "0.8s", animationDuration: "6s" }}>
          <span className="absolute inset-x-0 top-1/2 h-[28%] -translate-y-1/2 bg-accent" />
          <span className="absolute inset-y-0 left-1/2 w-[28%] -translate-x-1/2 bg-accent" />
        </div>
        <div aria-hidden className="shape-triangle absolute bottom-[4%] right-[12%] z-50 aspect-square w-[8%] rotate-12 bg-accent animate-float" style={{ animationDelay: "1.6s", animationDuration: "6.5s" }} />

        {/* Work */}
        {pieces.map((piece) => (
          <div
            key={piece.src}
            className={`absolute aspect-square animate-float ${piece.className}`}
            style={{ animationDelay: piece.delay, animationDuration: "6s" }}
          >
            <Image
              src={piece.src}
              alt={piece.alt}
              fill
              priority
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-contain drop-shadow-xl"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// Desktop: the same work and shapes spread around the edges of the hero,
// floating around the centered text. Sizes use min(vw, vh) so they scale with the screen.
const floatingPieces = [
  {
    src: "/mmm1.png",
    alt: "Allegro by Alo — Communicator Awards winner post",
    className: "left-[3%] top-[5%] w-[min(19vw,36vh)] -rotate-6",
    delay: "0s",
  },
  {
    src: "/worldcup3.png",
    alt: "FamilySearch World Cup campaign post",
    className: "bottom-[4%] left-[6%] w-[min(16vw,30vh)] rotate-6",
    delay: "0.8s",
  },
  {
    src: "/social-video1.png",
    alt: "Social media reel editing",
    className: "right-[10%] top-[4%] w-[min(17vw,32vh)] rotate-6",
    delay: "0.4s",
  },
  {
    src: "/honorTheirMemory.png",
    alt: "Honor Their Memory landing page",
    className: "bottom-[2%] right-[2%] w-[min(22vw,40vh)]",
    delay: "1.2s",
  },
];

export function HeroFloating({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      {/* Geometric shapes */}
      <div aria-hidden className="absolute right-[2%] top-[3%] aspect-square w-[min(8vw,15vh)] rounded-full bg-brand" />
      <div aria-hidden className="shape-triangle absolute bottom-[8%] left-[23%] aspect-square w-[min(4vw,8vh)] bg-foreground" />
      <div aria-hidden className="absolute left-[24%] top-[8%] aspect-square w-[min(3vw,6vh)] rotate-12 border-[5px] border-foreground" />

      {/* Small yellow accents */}
      <div aria-hidden className="absolute left-[2%] top-[50%] aspect-square w-[min(2.2vw,4vh)] rounded-full bg-accent animate-float" style={{ animationDelay: "0.4s", animationDuration: "5s" }} />
      <div aria-hidden className="absolute right-[24%] top-[12%] aspect-square w-[min(2vw,4vh)] animate-float" style={{ animationDelay: "0.8s", animationDuration: "6s" }}>
        <span className="absolute inset-x-0 top-1/2 h-[28%] -translate-y-1/2 bg-accent" />
        <span className="absolute inset-y-0 left-1/2 w-[28%] -translate-x-1/2 bg-accent" />
      </div>
      <div aria-hidden className="shape-triangle absolute bottom-[40%] right-[3%] aspect-square w-[min(3vw,6vh)] rotate-12 bg-accent animate-float" style={{ animationDelay: "1.6s", animationDuration: "6.5s" }} />

      {/* Work */}
      {floatingPieces.map((piece) => (
        <div
          key={piece.src}
          className={`absolute aspect-square animate-float ${piece.className}`}
          style={{ animationDelay: piece.delay, animationDuration: "6s" }}
        >
          <Image
            src={piece.src}
            alt={piece.alt}
            fill
            priority
            sizes="22vw"
            className="object-contain drop-shadow-xl"
          />
        </div>
      ))}
    </div>
  );
}
