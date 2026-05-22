import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Review } from '../../../types';

interface Props {
  reviews: Review[];
}

const fallbackReviews = [
  {
    id: 1,
    author_company: 'WV Peine',
    author_name: 'WV Peine',
    text: "I would like to express my sincere gratitude to SP!RES for the outstanding work done by its specialists over the past 5 years. A significant number of pipelines have been successfully restored, which has significantly improved the quality of our sewage infrastructure. Thanks to the new repair method used by SP!RES, the work is carried out with maximum comfort for residents. We were pleasantly surprised by how effective this system is. It is enough to provide them with access to the main pipeline, and SP!RES takes over the entire further process, regardless of how far away the damaged area is. Thanks to the SP!RES team",
    date: '2025-01-06',
    rating: 5,
    author_position: '',
    image: null,
  },
  {
    id: 2,
    author_company: 'Wasserverband gifhorm',
    author_name: 'Wasserverband gifhorm',
    text: "I would like to acknowledge SP!RES' exceptional commitment to quality and efficiency, which has not only helped solve pressing problems, but also improved the overall sanitary environment and the overall well-being and safety of our community. I highly recommend SP!RES technology to anyone who needs reliable, modern sewage solutions. Great job, SP!RES!",
    date: '2025-01-06',
    rating: 5,
    author_position: '',
    image: null,
  },
  {
    id: 3,
    author_company: 'WV Peine',
    author_name: 'WV Peine',
    text: "I would like to express my sincere gratitude to SP!RES for the outstanding work done by its specialists over the past 5 years. A significant number of pipelines have been successfully restored, which has significantly improved the quality of our sewage infrastructure. Thanks to the new repair method used by SP!RES, the work is carried out with maximum comfort for residents. We were pleasantly surprised by how effective this system is. It is enough to provide them with access to the main pipeline, and SP!RES takes over the entire further process, regardless of how far away the damaged area is. Thanks to the SP!RES team",
    date: '2025-01-06',
    rating: 5,
    author_position: '',
    image: null,
  },
  {
    id: 4,
    author_company: 'Wasserverband gifhorm',
    author_name: 'Wasserverband gifhorm',
    text: "I would like to acknowledge SP!RES' exceptional commitment to quality and efficiency, which has not only helped solve pressing problems, but also improved the overall sanitary environment and the overall well-being and safety of our community. I highly recommend SP!RES technology to anyone who needs reliable, modern sewage solutions. Great job, SP!RES!",
    date: '2025-01-06',
    rating: 5,
    author_position: '',
    image: null,
  },
  {
    id: 5,
    author_company: 'WV Peine',
    author_name: 'WV Peine',
    text: "I would like to express my sincere gratitude to SP!RES for the outstanding work done by its specialists over the past 5 years. A significant number of pipelines have been successfully restored, which has significantly improved the quality of our sewage infrastructure.",
    date: '2025-01-06',
    rating: 5,
    author_position: '',
    image: null,
  },
  {
    id: 6,
    author_company: 'Wasserverband gifhorm',
    author_name: 'Wasserverband gifhorm',
    text: "I would like to acknowledge SP!RES' exceptional commitment to quality and efficiency, which has not only helped solve pressing problems, but also improved the overall sanitary environment.",
    date: '2025-01-06',
    rating: 5,
    author_position: '',
    image: null,
  },
];

const PER_PAGE = 4;

export default function ReviewsSection({ reviews }: Props) {
  const { t } = useTranslation();
  const [page, setPage] = useState(0);
  const allItems = reviews.length >= PER_PAGE ? reviews : fallbackReviews;
  const totalPages = Math.ceil(allItems.length / PER_PAGE);
  const items = allItems.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  const prev = () => setPage((p) => (p === 0 ? totalPages - 1 : p - 1));
  const next = () => setPage((p) => (p === totalPages - 1 ? 0 : p + 1));

  return (
    <section className="w-full px-5 xl:px-[130px]">
      <div className="flex items-end justify-between mb-5">
        <div className="flex flex-col gap-5">
          <span className="text-[#99A3AA] text-[14px] leading-[120%]">
            [ {t('home.reviews_title')} ]
          </span>
          <h2 className="font-heading text-[40px] leading-[100%] uppercase text-dark">
            {t('home.reviews_heading')}
          </h2>
        </div>
        <div className="flex gap-[10px]">
          <button onClick={prev} className="w-[34px] h-[34px] bg-[#EBEFF2] rounded-[5px] flex items-center justify-center hover:bg-[#DCEDFF] transition-colors">
            <svg className="w-3 h-3 text-[#B2BABF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button onClick={next} className="w-[34px] h-[34px] bg-[#DCEDFF] rounded-[5px] flex items-center justify-center hover:brightness-110 transition-colors">
            <svg className="w-3 h-3 text-[#333]" fill="none" stroke="currentColor" viewBox="0 0 24 24" transform="rotate(180)">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex justify-center gap-5">
        {items.map((review) => (
          <div
            key={review.id}
            className="w-[400px] flex flex-col gap-[5px]"
          >
            <div className="h-[106px] rounded-[20px] border border-[#EBEFF2] bg-[#EBEFF2] flex items-center justify-center overflow-hidden">
              {review.image ? (
                <img src={review.image} alt={review.author_company || review.author_name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-14 h-14 rounded-full bg-[#003E60]/20 flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#003E60]/40" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
            <div className="bg-[#EBEFF2] rounded-[20px] p-5 flex flex-col gap-5 min-h-[313px]">
              <h4 className="font-heading text-[24px] leading-[100%] uppercase text-dark">
                {review.author_company || review.author_name}
              </h4>
              <p className="text-[18px] leading-[120%] text-dark line-clamp-6 flex-1">
                {review.text}
              </p>
              <span className="text-[#003E60] text-[16px] leading-[120%]">
                [ {new Date(review.date).toLocaleDateString('en-GB')} ]
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
