import PageMeta from '../components/PageMeta'
import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'

const services = [
  {
    title: 'Residential Construction',
    desc: 'From foundation to finishing, we build homes that combine structural integrity, comfort, and timeless architectural character.',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Commercial Construction',
    desc: 'We deliver functional, well-crafted commercial spaces designed to support business needs while making a lasting impression.',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Interior Designing',
    desc: 'Our interior design solutions blend elegance, comfort, and practicality to create spaces that feel refined and personal.',
    img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Home Renovation',
    desc: 'We transform existing spaces with thoughtful upgrades, enhancing beauty, functionality, and value while respecting your vision.',
    img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Architectural Planning',
    desc: 'We provide careful planning and design coordination to ensure every project begins with clarity, precision, and purpose.',
    img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Turnkey Projects',
    desc: 'From concept to completion, we manage every stage of your project, delivering a seamless experience and a ready-to-use space.',
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  },
]

export default function Services() {
  return (
    <>
      <PageMeta title="Services | ANTHONIOS – Builders & Interiors" description="Explore ANTHONIOS services including residential and commercial construction, interior design, renovation, architectural planning, and turnkey projects." />

      <section className="relative h-[52vh] min-h-[380px] flex items-center">
        <img src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80" alt="Luxury architectural interior" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/55" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <p className="text-gold tracking-[0.25em] text-xs uppercase mb-4">Our Services</p>
          <h1 className="font-heading text-4xl md:text-6xl text-white max-w-3xl leading-tight">Crafted Solutions for Every Space</h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading eyebrow="What We Do" title="Comprehensive Building & Interior Services" text="We offer a full range of construction and interior solutions, delivered with quality, creativity, and a commitment to your vision." />
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 80}>
                <article className="group bg-cream/40 border border-champagne/30 hover:border-gold/40 transition-all duration-300 h-full">
                  <div className="overflow-hidden rounded h-64">
                    <img src={s.img} alt={s.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-7">
                    <div className="w-8 h-px bg-gold mb-5" />
                    <h3 className="font-heading text-2xl text-charcoal mb-3">{s.title}</h3>
                    <p className="text-warm-gray text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-charcoal">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <p className="text-gold tracking-[0.25em] text-xs uppercase mb-4">Have a Project in Mind?</p>
            <h2 className="font-heading text-3xl md:text-4xl text-white mb-6">Let's Bring Your Vision to Life</h2>
            <p className="text-white/70 mb-8 leading-relaxed">Share your ideas with us and we'll help you shape them into a space that is beautiful, functional, and built to last.</p>
            <a href="/projects-contact" className="inline-flex items-center px-8 py-3.5 bg-gold text-white text-sm tracking-wide hover:bg-gold-dark transition-colors duration-200">Start a Conversation</a>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
