// @ts-ignore
import { Section } from './ui/Section';
import { Button } from './ui/Button';

export function Location() {
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.119140935912!2d77.05400531508215!3d28.473507282480655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1901a0300001%3A0x4a1801c1071424!2sSector%2014%2C%20Gurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin";
  const directionsUrl = "https://goo.gl/maps/Q3aM4xM1"; // Example shortened maps link

  return (
    <Section id="location">
      <div className="text-center mb-10">
        <h2>Find Us</h2>
      </div>

      <div className="bg-[var(--bg-card)] rounded-xl p-4 md:p-6 border border-[var(--border)]">
        {/* Info Strip */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
          <div className="flex items-center gap-2 text-[var(--text-primary)] font-medium text-center sm:text-left">
            <span className="text-[var(--primary)] text-xl">📍</span>
            <span>Shop 4, DLF Phase 1, Sector 14, Gurgaon, HR 122001</span>
          </div>
          <a href={directionsUrl} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
            <Button variant="ghost" className="w-full sm:w-auto !py-2 !px-4">Get Directions →</Button>
          </a>
        </div>

        {/* Map Embed */}
        <div className="w-full h-[400px] rounded-2xl overflow-hidden border-2 border-[var(--primary)] relative">
          <iframe 
            src={mapUrl} 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="FitZone Gym Location"
            className="absolute inset-0"
          ></iframe>
        </div>
      </div>
    </Section>
  );
}
