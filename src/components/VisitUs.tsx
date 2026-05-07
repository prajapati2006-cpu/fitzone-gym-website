// @ts-ignore
import { Section } from './ui/Section';
// @ts-ignore
import { Button } from './ui/Button';
// @ts-ignore
import { Phone, MessageCircle, Mail, MapPin, Camera } from 'lucide-react';

export function VisitUs() {
  return (
    <Section id="contact" className="bg-[var(--bg-base)]">
      <div className="text-center mb-12">
        <h2>Visit Us</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Timings */}
        <div className="bg-[var(--bg-card)] rounded-xl p-8 border border-[var(--border)]">
          <h3 className="mb-6 flex items-center gap-2">
            <span>Opening Hours</span>
            <span>🕐</span>
          </h3>
          
          <div className="flex flex-col gap-2 mb-6">
            <div className="flex justify-between items-center p-3 rounded-lg hover:bg-[var(--primary-light)] transition-colors">
              <span className="font-medium text-[var(--text-muted)]">Monday – Saturday</span>
              <span className="font-semibold text-right">5:30 AM – 10:30 PM</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg hover:bg-[var(--primary-light)] transition-colors">
              <span className="font-medium text-[var(--text-muted)]">Sunday</span>
              <span className="font-semibold text-right">7:00 AM – 1:00 PM</span>
            </div>
          </div>
          
          <p className="text-[var(--text-muted)] text-sm text-center italic">
            Closed on National Holidays
          </p>
        </div>

        {/* Right: Contact */}
        <div className="bg-[var(--bg-card)] rounded-xl p-8 border border-[var(--border)] flex flex-col">
          <h3 className="mb-6 flex items-center gap-2">
            <span>Get in Touch</span>
            <span>📞</span>
          </h3>
          
          <ul className="flex flex-col gap-5 flex-grow mb-8">
            <li>
              <a href="tel:9911223344" className="flex items-start gap-4 hover:text-[var(--primary)] transition-colors group">
                <Phone className="text-[var(--primary)] shrink-0 mt-0.5" size={20} />
                <span className="font-medium">9911223344</span>
              </a>
            </li>
            <li>
              <a href="https://wa.me/919911223344" target="_blank" rel="noreferrer" className="flex items-start gap-4 hover:text-[var(--primary)] transition-colors group">
                <MessageCircle className="text-[var(--primary)] shrink-0 mt-0.5" size={20} />
                <span className="font-medium">919911223344 (Chat with us)</span>
              </a>
            </li>
            <li>
              <a href="mailto:fitzonegurgaon@gmail.com" className="flex items-start gap-4 hover:text-[var(--primary)] transition-colors group">
                <Mail className="text-[var(--primary)] shrink-0 mt-0.5" size={20} />
                <span className="font-medium">fitzonegurgaon@gmail.com</span>
              </a>
            </li>
            <li>
              <a href="#location" className="flex items-start gap-4 hover:text-[var(--primary)] transition-colors group">
                <MapPin className="text-[var(--primary)] shrink-0 mt-0.5" size={20} />
                <span className="font-medium leading-tight">Shop 4, DLF Phase 1, Sector 14, Gurgaon, HR 122001</span>
              </a>
            </li>
            <li>
              <a href="https://instagram.com/fitzonefit" target="_blank" rel="noreferrer" className="flex items-start gap-4 hover:text-[var(--primary)] transition-colors group">
                <Camera className="text-[var(--primary)] shrink-0 mt-0.5" size={20} />
                <span className="font-medium">@fitzonefit</span>
              </a>
            </li>
          </ul>

          <a href="https://wa.me/919911223344" target="_blank" rel="noreferrer" className="mt-auto">
            <Button className="w-full text-lg">WhatsApp Us Now →</Button>
          </a>
        </div>
      </div>
    </Section>
  );
}
