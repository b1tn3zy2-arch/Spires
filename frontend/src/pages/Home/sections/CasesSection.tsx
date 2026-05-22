import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../utils/cn';
import type { Case } from '../../../types';

interface Props {
  cases: Case[];
}

export default function CasesSection({ cases }: Props) {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = cases[activeIndex];

  if (!cases.length) return null;

  const prev = () => setActiveIndex((i) => (i === 0 ? cases.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === cases.length - 1 ? 0 : i + 1));

  return (
    <section className="w-full px-5 xl:px-[130px]">
      <div className="flex flex-row items-center gap-5">
        {/* Left column */}
        <div className="bg-[#EBEFF2] rounded-[20px] px-[60px] py-10 w-[540px] h-[521px] flex flex-col justify-between shrink-0">
          <div className="flex flex-col gap-5">
            <span className="text-[#99A3AA] text-[14px] leading-[120%]">
              [ {t('home.cases_title')} ]
            </span>
            <h2 className="font-heading text-[40px] leading-[100%] uppercase text-dark">
              {t('home.cases_heading')}
            </h2>
            <p className="text-[20px] leading-[120%] text-dark">
              {t('home.cases_subtitle')}
            </p>
          </div>
          <Link
            to="/cases"
            className="inline-flex items-center px-[60px] py-5 bg-primary text-white rounded-[10px] text-[16px] leading-[120%] w-fit hover:brightness-110 transition-all"
          >
            {t('home.cases_more')}
          </Link>
        </div>

        {/* Right - carousel */}
        <div className="bg-[#EBEFF2] rounded-[20px] flex-1 h-[521px] flex flex-row items-stretch overflow-hidden">
          {/* Text */}
          <div className="flex flex-col justify-between py-10 pl-10 pr-5 flex-1">
            <div className="flex flex-col gap-[60px]">
              <span className="text-[#003E60] text-[16px] leading-[120%]">
                [ {active.year} ]
              </span>
              <div className="flex flex-col gap-5">
                <h3 className="font-heading text-[32px] leading-[100%] uppercase text-dark">
                  {active.title}
                </h3>
                <p className="text-[18px] leading-[120%] text-dark line-clamp-6">
                  {active.description}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-[60px]">
              <Link
                to={`/cases/${active.slug}`}
                className="inline-flex items-center px-[60px] py-[10px] border border-[#99A3AA] text-[#99A3AA] rounded-[10px] text-[16px] leading-[120%] w-fit hover:bg-[#99A3AA] hover:text-white transition-all"
              >
                {t('home.cases_detail')}
              </Link>
              <div className="flex items-center gap-[5px]">
                <button
                  onClick={prev}
                  className="w-6 h-6 bg-[#EBEFF2] rounded-[5px] flex items-center justify-center"
                >
                  <svg className="w-3 h-3 text-[#B2BABF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={next}
                  className="w-6 h-6 bg-[#99B9CA] rounded-[5px] flex items-center justify-center"
                >
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="w-[500px] h-full shrink-0">
            <img
              src={active.image || '/images/case-placeholder.jpg'}
              alt={active.title}
              className="w-full h-full object-cover rounded-r-[20px]"
            />
          </div>
        </div>

        {/* Vertical dots indicator */}
        <div className="flex flex-col gap-[9px]">
          {cases.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={cn(
                'w-3 h-3 rounded-full transition-colors',
                i === activeIndex ? 'border-2 border-primary bg-[#FDFEFF]' : 'bg-[#EBEFF2]'
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
