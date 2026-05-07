// @ts-ignore
import { Dumbbell, Camera, Phone, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#080808] text-[var(--text-primary)] pt-16 border-t border-[var(--border)]">
      <div className="max-w-[1100px] mx-auto px-4 md:px-5">
        
        {/* ROW 1: 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          
          {/* Left Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-[var(--primary)] rounded flex items-center justify-center text-white">
                <Dumbbell size={20} />
              </div>
              <span className="font-bold text-[20px]">FitZone Gym</span>
            </div>
            <p className="text-[var(--text-muted)] text-sm max-w-xs">
              Sweat Today. Shine Tomorrow. Gurgaon Sector 14's premier fitness destination.
            </p>
          </div>

          {/* Center Column */}
          <div className="md:mx-auto">
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="flex flex-col gap-2">
              <li><a href="#home" className="text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors text-sm">Home</a></li>
              <li><a href="#services" className="text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors text-sm">Services</a></li>
              <li><a href="#about" className="text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors text-sm">About</a></li>
              <li><a href="#contact" className="text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Right Column */}
          <div className="md:ml-auto">
            <h4 className="font-semibold text-lg mb-4">Connect</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="https://instagram.com/fitzonefit" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors text-sm">
                  <Camera size={16} />
                  <span>@fitzonefit</span>
                </a>
              </li>
              <li>
                <a href="tel:9911223344" className="flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors text-sm">
                  <Phone size={16} />
                  <span>9911223344</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/919911223344" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors text-sm">
                  <MessageCircle size={16} />
                  <span>WhatsApp Us</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ROW 2: Bottom Bar */}
        <div className="py-6 border-t border-[var(--primary)] text-center text-[var(--text-muted)] text-sm flex flex-col sm:flex-row justify-center gap-1">
          <span>&copy; 2025 FitZone Gym.</span>
          <span>
            Website by <a href="#" className="text-[var(--primary)] hover:underline">Vayra Digital Agency</a>
          </span>
        </div>

      </div>
    </footer>
  );
}
