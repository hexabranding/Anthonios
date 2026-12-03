import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <img src="/logo.png" alt="ANTHONIOS" className="h-28 md:h-32 w-auto mb-6" />
          <p className="text-white/65 text-sm leading-relaxed max-w-xs">
            Building dreams and creating timeless spaces through thoughtful construction and refined interiors.
          </p>
        </div>
        <div>
          <p className="text-gold text-xs tracking-[0.25em] uppercase mb-5">Navigation</p>
          <div className="flex flex-col gap-3 text-sm text-white/75">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <Link to="/about" className="hover:text-gold transition-colors">About Us</Link>
            <Link to="/services" className="hover:text-gold transition-colors">Services</Link>
            <Link to="/projects-contact" className="hover:text-gold transition-colors">Projects & Contact</Link>
          </div>
        </div>
        <div>
          <p className="text-gold text-xs tracking-[0.25em] uppercase mb-5">Services</p>
          <div className="flex flex-col gap-3 text-sm text-white/75">
            <span>Residential Construction</span>
            <span>Commercial Construction</span>
            <span>Interior Designing</span>
            <span>Turnkey Projects</span>
          </div>
        </div>
        <div>
          <p className="text-gold text-xs tracking-[0.25em] uppercase mb-5">Contact</p>
          <div className="flex flex-col gap-3 text-sm text-white/75">
            <p>Mamoottil House, Paradise Road, Vytilla, Cochin 19, Kerala</p>
            <p>+91 81297 09223</p>
            <a href="mailto:anthoniosbuilders@gmail.com" className="hover:text-gold transition-colors">anthoniosbuilders@gmail.com</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row gap-3 justify-between items-center text-xs text-white/45 tracking-wide">
          <p>&copy; {new Date().getFullYear()} ANTHONIOS &ndash; Builders &amp; Interiors. All rights reserved.</p>
          <p>
            Made by{' '}
            <a href="https://hexabranding.com" target="_blank" rel="noreferrer" className="text-gold hover:underline">
              Hexa Branding
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
