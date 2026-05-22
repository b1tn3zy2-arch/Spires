import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../utils/cn';
import type { FAQ } from '../../../types';

interface Props {
  items: FAQ[];
}

const fallbackItems = [
  { id: 1, question: 'What is the warranty period?', answer: "I would like to acknowledge SP!RES' exceptional commitment to quality and efficiency, which has not only helped solve pressing problems, but also improved the overall sanitary environment and the overall well-being and safety of our community. I highly recommend SP!RES technology to anyone who needs reliable, modern sewage solutions. Great job, SP!RES!", order: 1, is_active: true },
  { id: 2, question: 'What is the warranty period?', answer: 'Standard warranty period is 10 years from the date of installation.', order: 2, is_active: true },
  { id: 3, question: 'What is the warranty period?', answer: 'Standard warranty period is 10 years from the date of installation.', order: 3, is_active: true },
  { id: 4, question: 'What is the warranty period?', answer: 'Standard warranty period is 10 years from the date of installation.', order: 4, is_active: true },
  { id: 5, question: 'What is the warranty period?', answer: 'Standard warranty period is 10 years from the date of installation.', order: 5, is_active: true },
];

export default function FAQSection({ items }: Props) {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number>(0);
  const faqItems = items.length >= 3 ? items : fallbackItems;

  return (
    <section className="w-full px-5 xl:px-[130px]">
      <div className="flex flex-row gap-5 items-stretch">
        {/* Left */}
        <div className="bg-[#EBEFF2] rounded-[20px] px-[60px] py-10 w-[540px] flex flex-col justify-between shrink-0">
          <div className="flex flex-col gap-5">
            <span className="text-[#99A3AA] text-[14px] leading-[120%]">
              [ {t('home.faq_title')} ]
            </span>
            <h2 className="font-heading text-[40px] leading-[100%] uppercase text-dark">
              {t('home.faq_heading')}
            </h2>
          </div>
          <div className="flex flex-col gap-[10px]">
            <h4 className="font-heading text-[24px] leading-[100%] uppercase text-dark">
              {t('home.faq_notfound')}
            </h4>
            <p className="text-[16px] leading-[120%] text-dark">
              {t('home.faq_request')}
            </p>
            <a
              href="#contact"
              className="inline-flex items-center px-[60px] py-5 bg-primary text-white rounded-[10px] text-[16px] leading-[120%] w-fit mt-5 hover:brightness-110 transition-all"
            >
              {t('home.consultation')}
            </a>
          </div>
        </div>

        {/* Right - accordion */}
        <div className="flex-1 flex flex-col gap-5">
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.id}
                className={cn(
                  'bg-[#DCEDFF] rounded-[10px] flex flex-row items-start p-5 gap-5 transition-all duration-300',
                  isOpen ? 'min-h-[161px]' : 'h-[74px]'
                )}
              >
                <div className="flex-1 flex flex-col gap-[9px]">
                  <h4 className="font-heading text-[24px] leading-[100%] uppercase text-dark">
                    {item.question}
                  </h4>
                  {isOpen && (
                    <p className="text-[18px] leading-[120%] text-dark">
                      {item.answer}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="w-[34px] h-[34px] bg-[#003E60] rounded-full flex items-center justify-center shrink-0"
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    style={{ transform: isOpen ? 'rotate(0deg)' : 'rotate(180deg)' }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
