import Image from "next/image";
import { heroImage } from "@/lib/images";

export function Portrait({ hero = false, decorative = false }: { hero?: boolean; decorative?: boolean }) {
  return (
    <figure className={`portrait${hero ? " portrait--hero" : ""}`}>
      <Image src={heroImage.webp} width={heroImage.width} height={heroImage.height} preload={hero} alt={decorative ? "" : "Chinmay Vivek"} />
    </figure>
  );
}
