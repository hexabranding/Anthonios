import PageMeta from '../components/PageMeta'
import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'

const values = [
  { title: 'Quality', desc: 'We uphold high standards in materials, workmanship, and execution, ensuring every project is built to last.' },
  { title: 'Creativity', desc: 'We approach each space with fresh thinking, balancing aesthetic beauty with practical, purposeful design.' },
  { title: 'Customer Satisfaction', desc: 'We value trust and collaboration, working closely with clients to deliver outcomes that truly reflect their vision.' },
]

export default function About() {
  return (
    <>
      <PageMeta title="About Us | ANTHONIOS – Builders & Interiors" description="Learn about ANTHONIOS – Builders & Interiors, our story, vision, mission, and approach to quality construction and interior design." />

      <section className="relative h-[52vh] min-h-[380px] flex items-center overflow-hidden">
        <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80" alt="Modern architectural exterior" className="absolute inset-0 w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/55 to-charcoal/30" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <p className="text-gold tracking-[0.25em] text-xs uppercase mb-4">About Us</p>
          <h1 className="font-heading text-4xl md:text-6xl text-white max-w-3xl leading-tight">A Commitment to Timeless Craft</h1>
          <p className="mt-6 text-white/75 max-w-2xl text-base md:text-lg leading-relaxed">Creating refined spaces through quality construction, thoughtful design, and a client-first approach.</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          <ScrollReveal>
            <p className="text-gold tracking-[0.25em] text-xs uppercase mb-4">Our Story</p>
            <h2 className="font-heading text-3xl md:text-5xl text-charcoal leading-tight mb-6">Building Spaces with Purpose & Passion</h2>
            <p className="text-warm-gray leading-relaxed mb-5">
              ANTHONIOS – Builders & Interiors was founded on a simple belief: every space should be built with intention, care, and lasting quality. We bring together construction expertise and interior sensibility to create environments that feel both elegant and livable.
            </p>
            <p className="text-warm-gray leading-relaxed mb-8">
              From the first conversation to the final handover, we focus on understanding each client's needs and translating them into spaces that are thoughtfully designed, beautifully finished, and built to endure.
            </p>
            <div className="flex items-center gap-4 text-sm text-charcoal/80">
              <span className="w-10 h-px bg-gold" />
              <span className="tracking-wide">Quality · Creativity · Trust</span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <div className="relative">
              <div className="overflow-hidden rounded">
                <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80" alt="Luxury interior detail" className="w-full h-[340px] sm:h-[440px] lg:h-[520px] object-cover object-center transition-transform duration-700 hover:scale-[1.02]" loading="lazy" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading eyebrow="Vision & Mission" title="Guided by Purpose" text="Our direction is clear: to create spaces that inspire, perform, and endure through thoughtful design and disciplined execution." />
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal>
              <div className="bg-white p-10 md:p-12 h-full border border-champagne/40 rounded hover:border-gold/40 transition-colors duration-300">
                <p className="text-gold tracking-[0.25em] text-xs uppercase mb-4">Our Vision</p>
                <h3 className="font-heading text-3xl text-charcoal mb-5">Shaping Spaces That Inspire</h3>
                <p className="text-warm-gray leading-relaxed">To be a trusted name in construction and interiors, known for creating refined spaces that combine architectural integrity, thoughtful design, and enduring value.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div className="bg-white p-10 md:p-12 h-full border border-champagne/40 rounded hover:border-gold/40 transition-colors duration-300">
                <p className="text-gold tracking-[0.25em] text-xs uppercase mb-4">Our Mission</p>
                <h3 className="font-heading text-3xl text-charcoal mb-5">Delivering with Care & Excellence</h3>
                <p className="text-warm-gray leading-relaxed">To deliver high-quality construction and interior solutions through a client-focused process, creative thinking, and unwavering attention to detail at every stage.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          <ScrollReveal>
            <div className="relative">
              <div className="overflow-hidden rounded">
                <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80" alt="Architectural planning and design" className="w-full h-[340px] sm:h-[440px] lg:h-[520px] object-cover object-center transition-transform duration-700 hover:scale-[1.02]" loading="lazy" />
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <p className="text-gold tracking-[0.25em] text-xs uppercase mb-4">Our Approach</p>
            <h2 className="font-heading text-3xl md:text-5xl text-charcoal leading-tight mb-6">Thoughtful Process, Refined Results</h2>
            <p className="text-warm-gray leading-relaxed mb-5">
              We believe great spaces are the result of careful planning, open communication, and skilled execution. Our approach integrates construction and interior design seamlessly, ensuring every element works in harmony.
            </p>
            <p className="text-warm-gray leading-relaxed">
              By combining technical expertise with a keen eye for detail, we create environments that are not only visually striking but also practical, comfortable, and tailored to the people who use them.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-24 bg-beige/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal><SectionHeading eyebrow="Our Values" title="The Principles We Build On" text="Quality, creativity, and customer satisfaction guide everything we do—from planning to the final detail." /></ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 100}>
                <div className="bg-white p-10 h-full border border-champagne/40 rounded text-center hover:border-gold/40 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-px bg-gold mx-auto mb-6" />
                  <h3 className="font-heading text-2xl text-charcoal mb-4">{v.title}</h3>
                  <p className="text-warm-gray leading-relaxed text-sm">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
