// @ts-ignore

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function Section({ children, className = '', id, ...props }: SectionProps) {
  return (
    <section 
      id={id} 
      className={`py-[60px] md:py-[80px] px-4 md:px-5 ${className}`} 
      {...props}
    >
      <div className="max-w-[1100px] mx-auto w-full">
        {children}
      </div>
    </section>
  );
}
