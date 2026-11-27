import { useState } from 'react'

// Shows a cover image with a play button and only loads YouTube when clicked
// (faster, and no tracking until the visitor chooses to play).
export default function Video({ id, title, poster, caption }) {
  const [playing, setPlaying] = useState(false)

  return (
    <figure className="m-0">
      {playing ? (
        <iframe
          className="aspect-video w-full rounded-2xl shadow-lg"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group relative block w-full overflow-hidden rounded-2xl shadow-lg"
          aria-label={`Play video: ${title}`}
        >
          <img
            src={poster || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            className="block w-full transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#7a5ce0] shadow-xl transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
              <svg viewBox="0 0 20 20" fill="white" className="ml-1 h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
                <path d="M6.3 2.8A1.5 1.5 0 0 0 4 4.1v11.8a1.5 1.5 0 0 0 2.3 1.3l9.4-5.9a1.5 1.5 0 0 0 0-2.6L6.3 2.8Z" />
              </svg>
            </span>
          </span>
        </button>
      )}
      {caption && <figcaption className="mt-3 text-center text-sm text-muted">{caption}</figcaption>}
    </figure>
  )
}
