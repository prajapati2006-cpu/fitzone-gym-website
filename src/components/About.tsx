// @ts-ignore
import { Section } from './ui/Section';
import { Button } from './ui/Button';

export function About() {
  const usps = [
    "Fully AC 5000 sq ft Floor",
    "ISSA Certified Trainers",
    "Complimentary Diet Plan",
    "Trusted Since 2020"
  ];

  return (
    <Section id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Image */}
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1400&q=80" 
            alt="FitZone Gym Interior" 
            loading="lazy"
            decoding="async"
            className="w-full h-auto object-cover rounded-2xl shadow-xl aspect-square lg:aspect-[4/5]"
          />
        </div>

        {/* Right: Content */}
        <div>
          <h2 className="mb-6">About FitZone Gym</h2>
          <p className="text-[var(--text-muted)] text-lg mb-8">
            FitZone Gym has been serving Gurgaon Sector 14 since 2020, offering a premium fitness experience with state-of-the-art equipment and expert guidance.
          </p>

          <ul className="flex flex-col gap-4 mb-8">
            {usps.map((usp, index) => (
              <li key={index} className="flex items-center gap-3">
                <span className="text-[var(--primary)] text-xl">✅</span>
                <span className="font-medium">{usp}</span>
              </li>
            ))}
          </ul>

          <a href="#contact" className="inline-block mb-10">
            <Button>Contact Us →</Button>
          </a>

          {/* Stats Row */}
          <div className="flex flex-wrap items-center gap-y-4 gap-x-6 sm:gap-x-8 border-t border-[var(--border)] pt-8">
            <div>
              <div className="text-[var(--primary)] font-bold text-2xl md:text-3xl">300+</div>
              <div className="text-[var(--text-muted)] text-sm font-medium mt-1">Members</div>
            </div>
            <div className="w-[1px] h-10 bg-[var(--border)] hidden sm:block"></div>
            <div>
              <div className="text-[var(--primary)] font-bold text-2xl md:text-3xl">2020</div>
              <div className="text-[var(--text-muted)] text-sm font-medium mt-1">Est.</div>
            </div>
            <div className="w-[1px] h-10 bg-[var(--border)] hidden sm:block"></div>
            <div>
              <div className="text-[var(--primary)] font-bold text-2xl md:text-3xl">6</div>
              <div className="text-[var(--text-muted)] text-sm font-medium mt-1">Services</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
