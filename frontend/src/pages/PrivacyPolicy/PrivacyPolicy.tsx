import { useQuery } from '@tanstack/react-query';
import { getPrivacyPolicy } from '../../api/endpoints';
import FadeInView from '../../components/FadeInView';
import ContactSection from '../../components/ContactSection';

export default function PrivacyPolicy() {
  const { data: policy } = useQuery({
    queryKey: ['privacyPolicy'],
    queryFn: getPrivacyPolicy,
    staleTime: 0,
  });

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="flex-1 w-full px-5 xl:px-[130px] pt-[107px] pb-20">
        <div className="max-w-[1100px] mx-auto">
          <FadeInView>
            <span className="text-[#99A3AA] text-[14px] leading-[17px]">
              [ Main - Privacy policy ]
            </span>
            <h1 className="font-heading text-[64px] leading-[100%] uppercase text-dark mt-[77px] mb-10">
              {policy?.title || 'Privacy policy'}
            </h1>
            {policy?.content && (
              <div
                className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:uppercase prose-headings:text-dark prose-p:text-[18px] prose-p:leading-[150%] prose-li:text-[18px]"
                dangerouslySetInnerHTML={{ __html: policy.content }}
              />
            )}
            {policy?.updated_at && (
              <p className="text-[#99A3AA] text-[14px] mt-10">
                Last updated: {new Date(policy.updated_at).toLocaleDateString('en-GB')}
              </p>
            )}
          </FadeInView>
        </div>
      </div>
      <ContactSection />
    </div>
  );
}
