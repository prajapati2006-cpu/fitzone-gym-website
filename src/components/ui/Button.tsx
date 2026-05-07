// @ts-ignore

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseStyle = "inline-flex items-center justify-center rounded-lg px-7 py-[14px] font-semibold transition-all duration-200";
  
  const variants = {
    primary: "bg-[var(--primary)] text-white hover:brightness-110",
    ghost: "border-2 border-[var(--primary)] text-white hover:bg-[var(--primary)]",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
