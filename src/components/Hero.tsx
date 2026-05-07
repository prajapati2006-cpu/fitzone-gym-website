// @ts-ignore
import { Button } from './ui/Button';

export function Hero() {
  return (
    <section 
      id="home"
      className="relative min-h-[calc(100vh-80px)] flex items-center pt-10 pb-20 px-4 md:px-5"
    >
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80")' }}
      >
        <div className="absolute inset-0 bg-black/65 z-0" />
      </div>

      <div className="max-w-[1100px] mx-auto w-full relative z-10">
        <div className="max-w-2xl fade-in-up">
          <label className="text-[var(--primary)] mb-4 inline-block tracking-wider">
            Welcome to FitZone Gym
          </label>
          
          <h1 className="mb-2 leading-tight">
            FitZone Gym
          </h1>
          
          <h2 className="text-[var(--primary)] mb-6">
            Sweat Today. Shine Tomorrow.
          </h2>
          
          <p className="text-[var(--text-muted)] text-lg mb-8 max-w-xl">
            Gurgaon Sector 14's trusted gym since 2020 — certified trainers, real results.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a href="#contact" className="w-full sm:w-auto">
              <Button className="w-full">Join Now</Button>
            </a>
            <a href="https://wa.me/919911223344" target="_blank" rel="noreferrer" className="w-full sm:w-auto">
              <Button variant="ghost" className="w-full">WhatsApp Us ▶</Button>
            </a>
          </div>
          
          <div className="flex items-center gap-2 text-[var(--text-muted)] font-medium text-sm">
            <span className="text-yellow-400 text-lg leading-none">⭐</span>
            <span>300+ Members</span>
            <span className="mx-2 opacity-50">|</span>
            <span>Est. 2020</span>
          </div>
        </div>
      </div>
    </section>
  );
}
