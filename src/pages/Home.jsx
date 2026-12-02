import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'

const featured = [
  { img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', title: 'Luxury Residence', category: 'Residential' },
  { img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80', title: 'Modern Villa', category: 'Residential' },
  { img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80', title: 'Commercial Space', category: 'Commercial' },
]

const reasons = [
  { title: 'Quality Craftsmanship', desc: 'Every detail is executed with precision, using carefully selected materials and proven building practices.' },
  { title: 'Thoughtful Design', desc: 'We blend functionality and elegance to create spaces that feel refined, comfortable, and enduring.' },
  { title: 'Client-Centered Approach', desc: 'From concept to completion, we listen closely and shape every project around your vision and needs.' },
  { title: 'End-to-End Delivery', desc: 'Our team manages planning, construction, and interiors with clarity, care, and professional accountability.' },
]

export default function Home() {
  return (
    <>
      <PageMeta title="ANTHONIOS – Builders & Interiors | Building Dreams, Creating Timeless Spaces" description="ANTHONIOS – Builders & Interiors delivers premium residential and commercial construction, interior design, and turnkey projects." />
      <title>ANTHONIOS – Builders & Interiors | Building Dreams, Creating Timeless Spaces</title>
      <meta name="description" content="ANTHONIOS – Builders & Interiors delivers premium residential and commercial construction, interior design, and turnkey projects." />

      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center">
        <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=80" alt="Luxury modern home exterior" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/20" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 w-full">
          <div className="max-w-3xl">
            <p className="text-gold tracking-[0.3em] text-xs md:text-sm uppercase mb-6">Builders & Interiors</p>
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6">
              Building Dreams.<br />Creating Timeless Spaces.
            </h1>
            <p className="text-white/85 text-base md:text-lg leading-relaxed max-w-2xl mb-10">
              ANTHONIOS brings together refined design, quality construction, and meticulous execution to craft spaces that reflect your vision and stand the test of time.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services" className="inline-flex items-center px-8 py-3.5 bg-gold text-white text-sm tracking-wide hover:bg-gold-dark transition-colors duration-200">
                Explore Our Services
              </Link>
              <Link to="/projects-contact" className="inline-flex items-center px-8 py-3.5 border border-white/60 text-white text-sm tracking-wide hover:bg-white hover:text-charcoal transition-colors duration-200">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <ScrollReveal>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80" alt="Elegant interior living space" className="w-full h-[480px] object-cover rounded" />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <p className="text-gold tracking-[0.25em] text-xs uppercase mb-4">Welcome to ANTHONIOS</p>
            <h2 className="font-heading text-3xl md:text-5xl text-charcoal leading-tight mb-6">Where Vision Meets Craftsmanship</h2>
            <p className="text-warm-gray leading-relaxed mb-5">
              ANTHONIOS – Builders & Interiors is dedicated to creating spaces that are beautiful, functional, and built with integrity. From residential homes to commercial environments, we bring a thoughtful approach to every project.
            </p>
            <p className="text-warm-gray leading-relaxed mb-8">
              Our work is guided by a commitment to quality, creativity, and customer satisfaction—ensuring each space we create feels personal, purposeful, and timeless.
            </p>
            <Link to="/about" className="inline-flex items-center text-gold-dark text-sm tracking-wide hover:text-gold transition-colors">
              Discover Our Story <span className="ml-2">→</span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal><SectionHeading eyebrow="Featured Projects" title="Spaces Crafted with Purpose" text="A glimpse into the kind of residential and commercial environments we bring to life with care and precision." /></ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {featured.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 100}>
                <div className="group cursor-pointer">
                  <div className="overflow-hidden rounded mb-5">
                    <img src={p.img} alt={p.title} className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <p className="text-gold text-xs tracking-[0.2em] uppercase mb-2">{p.category}</p>
                  <h3 className="font-heading text-2xl text-charcoal">{p.title}</h3>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-beige/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal><SectionHeading eyebrow="Why Choose Us" title="Built on Trust, Defined by Detail" text="We approach every project with professionalism, transparency, and a dedication to delivering spaces that exceed expectations." /></ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((r, i) => (
              <ScrollReveal key={r.title} delay={i * 80}>
                <div className="bg-white p-8 h-full border border-champagne/40 hover:border-gold/40 transition-colors duration-300">
                  <div className="w-10 h-px bg-gold mb-6" />
                  <h3 className="font-heading text-xl text-charcoal mb-3">{r.title}</h3>
                  <p className="text-warm-gray text-sm leading-relaxed">{r.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-6">
          <ScrollReveal>
            <div className="relative group overflow-hidden rounded-md h-[520px]">
              <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80" alt="Premium interior design" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
              <div className="absolute bottom-0 p-8">
                <p className="text-gold text-xs tracking-[0.2em] uppercase mb-2">Interiors</p>
                <h3 className="font-heading text-3xl text-white">Elegant Interior Spaces</h3>
              </div>
            </div>
          </ScrollReveal>
          <div className="grid gap-6">
            <ScrollReveal delay={100}>
              <div className="relative group overflow-hidden rounded-md h-[248px]">
                <img src="https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80" alt="Architectural construction" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <div className="absolute bottom-0 p-6"><p className="text-gold text-xs tracking-[0.2em] uppercase mb-1">Construction</p><h3 className="font-heading text-2xl text-white">Architectural Excellence</h3></div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={180}>
              <div className="relative group overflow-hidden rounded-md h-[248px]">
                <img src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80" alt="Luxury living room" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <div className="absolute bottom-0 p-6"><p className="text-gold text-xs tracking-[0.2em] uppercase mb-1">Living Spaces</p><h3 className="font-heading text-2xl text-white">Timeless Comfort</h3></div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-28">
        <img src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=80" alt="Luxury architecture" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/70" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <p className="text-gold tracking-[0.25em] text-xs uppercase mb-4">Let's Build Together</p>
            <h2 className="font-heading text-3xl md:text-5xl text-white leading-tight mb-6">Ready to Create Your Dream Space?</h2>
            <p className="text-white/75 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">Whether you're planning a new build, a renovation, or a complete interior transformation, we're here to bring your vision to life.</p>
            <Link to="/projects-contact" className="inline-flex items-center px-10 py-4 bg-gold text-white text-sm tracking-wide hover:bg-gold-dark transition-colors duration-200">Get in Touch</Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}

