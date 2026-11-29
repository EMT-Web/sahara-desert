import Image from 'next/image'
import { urlFor } from '@/lib/sanity'

// Renders a guide from Sanity (`profileImage`) or from the local fallback
// list in src/data/team.js (`image`, a /public path). Guides without a photo
// get a monogram tile so new team members can be published before a photo exists.
export default function GuideCard({ guide }) {
  const src = guide.profileImage
    ? urlFor(guide.profileImage).width(600).height(750).url()
    : guide.image || ''
  const quote = guide.guestQuote || guide.quote

  return (
    <article className="card overflow-hidden group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand-200">
        {src ? (
          <Image
            src={src}
            alt={`${guide.name}, ${guide.role || 'Sahara desert guide'}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-desert-600 to-night-800">
            <span className="font-serif text-7xl text-sand-100" aria-hidden="true">{guide.name?.charAt(0)}</span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-2xl font-serif font-medium text-ink-900 mb-1">{guide.name}</h3>
        {guide.role && <p className="text-desert-700 text-sm font-semibold mb-3">{guide.role}</p>}
        {guide.bio && <p className="text-ink-600 text-sm mb-4 leading-relaxed">{guide.bio}</p>}

        {quote?.text && (
          <blockquote className="mb-4 border-l-2 border-desert-600 pl-4">
            <p className="font-serif italic text-ink-800 leading-snug">&ldquo;{quote.text}&rdquo;</p>
            {quote.author && <footer className="mt-1 text-xs text-ink-500">{quote.author}, Tripadvisor</footer>}
          </blockquote>
        )}

        <div className="mt-auto space-y-1 text-sm">
          {guide.languages?.length > 0 && (
            <p className="text-ink-500"><span className="font-semibold text-ink-700 mr-1">Languages:</span>{guide.languages.join(', ')}</p>
          )}
          {guide.experience && (
            <p className="text-ink-500"><span className="font-semibold text-ink-700 mr-1">Experience:</span>{guide.experience}</p>
          )}
        </div>
      </div>
    </article>
  )
}
