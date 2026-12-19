import type { Attraction } from "@/content/attractions";

export function AttractionCredit({ place }: { place: Attraction }) {
  return (
    <figcaption>
      <a href={`https://commons.wikimedia.org/wiki/File:${place.file}`}>{place.author}</a>
      {" · "}
      <a href={`https://creativecommons.org/${place.licensePath}/`}>{place.license}</a>
      {" · Resized"}
    </figcaption>
  );
}
