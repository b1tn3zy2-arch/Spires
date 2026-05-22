interface SectionTitleProps {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
  center?: boolean;
}

export default function SectionTitle({ children, className, light, center }: SectionTitleProps) {
  return (
    <div className={`${center ? 'text-center' : 'text-left'} mb-10 ${className || ''}`}>
      <h2 className={`font-heading text-[40px] leading-[100%] uppercase text-balance ${light ? 'text-white' : 'text-dark'}`}>
        {children}
      </h2>
    </div>
  );
}
