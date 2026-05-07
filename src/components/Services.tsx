// @ts-ignore
import { Section } from './ui/Section';
import { Dumbbell, HeartPulse, UserCheck, Music, Lock, Car } from 'lucide-react';

export function Services() {
  const services = [
    {
      title: 'Weight Training',
      description: 'Free weights and advanced resistance machines.',
      icon: <Dumbbell size={40} className="text-[var(--primary)]" />
    },
    {
      title: 'Cardio Zone',
      description: 'Treadmills, ellipticals, and stationary bikes.',
      icon: <HeartPulse size={40} className="text-[var(--primary)]" />
    },
    {
      title: 'Personal Training',
      description: '1-on-1 coaching customized for your goals.',
      icon: <UserCheck size={40} className="text-[var(--primary)]" />
    },
    {
      title: 'Zumba Classes',
      description: 'Fun, high-energy group fitness sessions.',
      icon: <Music size={40} className="text-[var(--primary)]" />
    },
    {
      title: 'Locker Room',
      description: 'Clean, secure lockers and fresh showers.',
      icon: <Lock size={40} className="text-[var(--primary)]" />
    },
    {
      title: 'Free Parking',
      description: 'Hassle-free parking right outside the gym.',
      icon: <Car size={40} className="text-[var(--primary)]" />
    }
  ];

  return (
    <Section id="services" className="bg-[var(--bg-base)]">
      <div className="text-center mb-12">
        <h2>Our Services</h2>
        <p className="text-[var(--text-muted)] mt-2">Everything you need under one roof</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div 
            key={index}
            className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-6 transition-all duration-250 hover:border-[var(--primary)] hover:-translate-y-1 group"
          >
            <div className="mb-4">
              {service.icon}
            </div>
            <h3 className="mb-2 group-hover:text-[var(--primary)] transition-colors">{service.title}</h3>
            <p className="text-[var(--text-muted)] m-0">{service.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
