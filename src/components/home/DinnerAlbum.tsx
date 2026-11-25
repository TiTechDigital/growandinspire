export function DinnerAlbum() {
  return (
    <div className="mx-auto max-w-xl rounded-3xl overflow-hidden shadow-sm bg-brand-dark">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/dinner-poster.png"
        alt="The Founders Table — Dinner with Alketa, Berlin Edition, 15 Dhjetor, ora 20:00"
        width={1254}
        height={1254}
        className="w-full h-auto block"
        loading="eager"
      />
    </div>
  )
}
