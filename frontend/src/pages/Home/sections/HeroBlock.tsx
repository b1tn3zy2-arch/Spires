import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { getSiteSettings } from '../../../api/endpoints';
import { cn } from '../../../utils/cn';
import Button from '../../../components/Button';

const totalSlides = 3;

export default function HeroBlock() {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const { data: settings } = useQuery({
    queryKey: ['siteSettings'],
    queryFn: getSiteSettings,
    staleTime: 300000,
  });

  const prev = useCallback(() => setActive((i) => (i === 0 ? totalSlides - 1 : i - 1)), []);
  const next = useCallback(() => setActive((i) => (i === totalSlides - 1 ? 0 : i + 1)), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="w-full px-5 xl:px-[130px]">
      <div className="relative h-[629px] rounded-[20px] overflow-hidden bg-cover bg-center transition-all duration-700"
        style={{ backgroundImage: `url(${settings?.hero_image || '/images/hero-bg.jpg'})` }}
      >
        {/* Content at bottom-left */}
        <div className="absolute left-[60px] bottom-[82px] flex flex-col gap-10 max-w-[884px] z-10">
          <div className="flex flex-col gap-5">
            <h1 className="font-heading text-[64px] leading-[100%] uppercase text-white">
              {t('home.hero_title')}
            </h1>
            <p className="text-[20px] leading-[120%] text-white">
              {t('home.hero_subtitle')}
            </p>
          </div>
          <Button className="text-[16px] leading-[120%] px-[60px] py-5">
            {settings?.hero_button_text || t('home.cta')}
          </Button>
        </div>

        {/* Arrow left */}
        <button onClick={prev} className="absolute left-[10px] top-[303px] w-6 h-6 flex items-center justify-center z-10">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 6L9 12L15 18" stroke="#FFFEFD" strokeWidth="1" />
          </svg>
        </button>

        {/* Arrow right */}
        <button onClick={next} className="absolute right-[10px] top-[303px] w-6 h-6 flex items-center justify-center z-10 scale-x-[-1]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 6L9 12L15 18" stroke="#FFFEFD" strokeWidth="1" />
          </svg>
        </button>

        {/* Dots */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-8 flex gap-[9px] z-10">
          {Array.from({ length: totalSlides }, (_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn(
                'w-3 h-3 rounded-full transition-colors',
                i === active
                  ? 'bg-[#FDFEFF] border-2 border-[#FD9D00]'
                  : 'bg-[#FDFEFF]'
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
