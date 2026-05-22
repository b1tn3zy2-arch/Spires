import { useQuery } from '@tanstack/react-query';
import { getTechnologies, getCases, getReviews, getFAQ } from '../../api/endpoints';
import HeroBlock from './sections/HeroBlock';
import TechnologySection from './sections/TechnologySection';
import AdvantagesSection from './sections/AdvantagesSection';
import AboutSection from './sections/AboutSection';
import CasesSection from './sections/CasesSection';
import ReviewsSection from './sections/ReviewsSection';
import FAQSection from './sections/FAQSection';
import ApplicationSection from './sections/ApplicationSection';

export default function Home() {
  const { data: technologies } = useQuery({
    queryKey: ['technologies'],
    queryFn: getTechnologies,
  });

  const { data: casesData } = useQuery({
    queryKey: ['cases', 1],
    queryFn: () => getCases(1),
  });

  const { data: reviews } = useQuery({
    queryKey: ['reviews'],
    queryFn: getReviews,
  });

  const { data: faqItems } = useQuery({
    queryKey: ['faq'],
    queryFn: getFAQ,
  });

  const cases = casesData?.results || [];
  const reviewsList = reviews || [];
  const faqList = faqItems || [];

  return (
    <main className="flex flex-col gap-[90px] pb-10 bg-[#FDFEFF]">
      <HeroBlock />
      <TechnologySection />
      <AdvantagesSection />
      <AboutSection />
      <CasesSection cases={cases} />
      <ReviewsSection reviews={reviewsList} />
      <FAQSection items={faqList} />
      <ApplicationSection />
    </main>
  );
}
