export default function Photo({ base, alt }: { base: string; alt: string }) {
  const src = (name: string, w: number) => `${base}_${name}_${w}x${w}.png`;
  const set = [["mobile_small_256", 256], ["mobile_320", 320], ["mobile_480", 480], ["tablet_768", 768]] as const;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="photo w-60 md:w-80 mx-auto"
      src={src("mobile_480", 480)}
      srcSet={set.map(([n, w]) => `${src(n, w)} ${w}w`).join(", ")}
      sizes="(min-width: 768px) 320px, 240px"
      width={480}
      height={480}
      alt={alt}
    />
  );
}
