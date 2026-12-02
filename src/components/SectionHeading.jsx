export default function SectionHeading({ eyebrow, title, text, center = true, light = false }) {
  return (
    <div className={`${center ? 'text-center mx-auto' : ''} max-w-3xl mb-14`}>
      {eyebrow && <p className="text-gold tracking-[0.25em] text-xs font-medium uppercase mb-4">{eyebrow}</p>}
      <h2 className={`font-heading text-3xl md:text-5xl leading-tight mb-5 ${light ? 'text-white' : 'text-charcoal'}`}>{title}</h2>
      {text && <p className={`text-base md:text-lg leading-relaxed ${light ? 'text-white/80' : 'text-warm-gray'}`}>{text}</p>}
      <div className={`mt-6 h-px w-16 bg-gold ${center ? 'mx-auto' : ''}`} />
    </div>
  )
}
