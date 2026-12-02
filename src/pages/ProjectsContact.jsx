import { useState } from 'react'
import PageMeta from '../components/PageMeta'
import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'

const projects = [
  { img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', title: 'Contemporary Family Home', category: 'Residential' },
  { img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80', title: 'Modern Villa Retreat', category: 'Residential' },
  { img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80', title: 'Elegant Living Interior', category: 'Residential' },
  { img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80', title: 'Corporate Office Facade', category: 'Commercial' },
  { img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80', title: 'Refined Workspace', category: 'Commercial' },
  { img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80', title: 'Hospitality Interior', category: 'Commercial' },
]

const filters = ['All', 'Residential', 'Commercial']

export default function ProjectsContact() {
  const [filter, setFilter] = useState('All')
  const [sent, setSent] = useState(false)
  const visible = filter === 'All' ? projects : projects.filter(p => p.category === filter)

  const onSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <PageMeta title="Projects & Contact | ANTHONIOS â€“ Builders & Interiors" description="View ANTHONIOS project gallery and get in touch for residential and commercial construction, interiors, and turnkey projects." />

      <section className="relative h-[52vh] min-h-[380px] flex items-center">
        <img src="https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1600&q=80" alt="Architectural project showcase" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/55" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <p className="text-gold tracking-[0.25em] text-xs uppercase mb-4">Projects & Contact</p>
          <h1 className="font-heading text-4xl md:text-6xl text-white max-w-3xl leading-tight">Our Work & How to Reach Us</h1>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading eyebrow="Project Gallery" title="A Showcase of Inspired Spaces" text="Explore a selection of residential and commercial spaces reflecting our commitment to quality, design, and craftsmanship." />
          </ScrollReveal>
          <ScrollReveal>
            <div className="flex justify-center gap-3 mb-12 flex-wrap">
              {filters.map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-6 py-2.5 text-sm tracking-wide border transition-colors duration-200 ${filter === f ? 'bg-gold border-gold text-white' : 'border-champagne text-charcoal hover:border-gold hover:text-gold-dark'}`}>
                  {f}
                </button>
              ))}
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visible.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 70}>
                <div className="group">
                  <div className="overflow-hidden rounded h-80 mb-5">
                    <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <p className="text-gold text-xs tracking-[0.2em] uppercase mb-2">{p.category}</p>
                  <h3 className="font-heading text-2xl text-charcoal">{p.title}</h3>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 bg-cream" id="contact">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14">
          <ScrollReveal>
            <p className="text-gold tracking-[0.25em] text-xs uppercase mb-4">Get in Touch</p>
            <h2 className="font-heading text-3xl md:text-5xl text-charcoal leading-tight mb-6">Let's Discuss Your Project</h2>
            <p className="text-warm-gray leading-relaxed mb-10 max-w-lg">
              Whether you're planning a new construction, an interior transformation, or a turnkey project, we'd love to hear from you. Reach out and let's start shaping your vision.
            </p>

            <div className="space-y-6 mb-10">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-gold mb-1">Location</p>
                <p className="text-charcoal">Mamoottil House, Paradise Road, Vytilla, Cochin 19, Kerala</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-gold mb-1">Phone</p>
                <p className="text-charcoal">+91 81297 09223</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-gold mb-1">Email</p>
                <a href="mailto:anthoniosbuilders@gmail.com" className="text-charcoal hover:text-gold-dark transition-colors">anthoniosbuilders@gmail.com</a>
              </div>
            </div>

            <a href="https://wa.me/918129709223?text=Hello%20ANTHONIOS%2C%20I%20would%20like%20to%20enquire%20about%20your%20services." target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-3 px-7 py-3.5 border border-gold text-gold-dark hover:bg-gold hover:text-white transition-colors duration-200 text-sm tracking-wide">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.94 11.94 0 0012.02 0C5.39 0 .02 5.37.02 12c0 2.12.55 4.19 1.6 6.01L0 24l6.15-1.61A11.95 11.95 0 0012.01 24C18.64 24 24 18.63 24 12c0-3.2-1.25-6.21-3.48-8.52zM12.01 21.8c-1.86 0-3.68-.5-5.27-1.44l-.38-.23-3.65.96.97-3.56-.25-.37A9.77 9.77 0 012.22 12c0-5.4 4.4-9.8 9.8-9.8 2.62 0 5.08 1.02 6.93 2.87A9.74 9.74 0 0121.8 12c0 5.4-4.4 9.8-9.79 9.8zm5.37-7.34c-.29-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.66.15-.2.29-.76.96-.93 1.16-.17.19-.34.22-.64.07-.29-.15-1.23-.45-2.35-1.45-.87-.77-1.46-1.73-1.63-2.02-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.19.05-.37-.02-.51-.08-.15-.66-1.6-.91-2.19-.24-.58-.49-.5-.66-.51h-.57c-.19 0-.51.07-.78.37-.27.29-1.03 1-1.03 2.44 0 1.44 1.05 2.83 1.2 3.03.15.19 2.07 3.16 5.02 4.43.7.3 1.25.48 1.67.62.7.22 1.34.19 1.85.12.56-.08 1.74-.71 1.98-1.4.25-.68.25-1.27.17-1.4-.07-.12-.27-.19-.56-.34z"/></svg>
              WhatsApp Enquiry
            </a>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <div className="bg-white p-8 md:p-10 border border-champagne/40">
              <h3 className="font-heading text-2xl text-charcoal mb-6">Send an Enquiry</h3>
              {sent ? (
                <div className="py-12 text-center">
                  <div className="w-12 h-px bg-gold mx-auto mb-6" />
                  <p className="font-heading text-2xl text-charcoal mb-3">Thank You</p>
                  <p className="text-warm-gray">Your enquiry has been noted. Please connect with us directly via phone or WhatsApp for a quick response.</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-warm-gray mb-2" htmlFor="name">Full Name</label>
                    <input id="name" required className="w-full border border-champagne/70 px-4 py-3 text-sm outline-none focus:border-gold transition-colors bg-transparent" placeholder="Your name" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs tracking-[0.15em] uppercase text-warm-gray mb-2" htmlFor="email">Email</label>
                      <input id="email" type="email" required className="w-full border border-champagne/70 px-4 py-3 text-sm outline-none focus:border-gold transition-colors bg-transparent" placeholder="you@example.com" />
                    </div>
                    <div>
                      <label className="block text-xs tracking-[0.15em] uppercase text-warm-gray mb-2" htmlFor="phone">Phone</label>
                      <input id="phone" className="w-full border border-champagne/70 px-4 py-3 text-sm outline-none focus:border-gold transition-colors bg-transparent" placeholder="+91 81297 09223" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-warm-gray mb-2" htmlFor="service">Service of Interest</label>
                    <select id="service" className="w-full border border-champagne/70 px-4 py-3 text-sm outline-none focus:border-gold transition-colors bg-transparent text-charcoal">
                      <option>Residential Construction</option>
                      <option>Commercial Construction</option>
                      <option>Interior Designing</option>
                      <option>Home Renovation</option>
                      <option>Architectural Planning</option>
                      <option>Turnkey Projects</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-warm-gray mb-2" htmlFor="message">Message</label>
                    <textarea id="message" required rows="5" className="w-full border border-champagne/70 px-4 py-3 text-sm outline-none focus:border-gold transition-colors bg-transparent resize-none" placeholder="Tell us about your project..." />
                  </div>
                  <button type="submit" className="w-full bg-gold text-white py-3.5 text-sm tracking-wide hover:bg-gold-dark transition-colors duration-200">Send Enquiry</button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
