import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getTraining } from '../../api/endpoints';
import FadeInView from '../../components/FadeInView';
import ContactForm from '../../components/ContactForm';
import Loader from '../../components/Loader';

export default function TrainingDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();

  const { data: training, isLoading } = useQuery({
    queryKey: ['training', slug],
    queryFn: () => getTraining(slug!),
    enabled: !!slug,
  });

  if (isLoading) return <Loader />;
  if (!training) return <div className="py-20 text-center text-gray-text">Программа не найдена</div>;

  return (
    <main className="py-14">
      <div className="max-w-container mx-auto px-5">
        <FadeInView>
          <Link to="/training" className="text-primary hover:underline mb-4 inline-block">&larr; Назад к обучению</Link>
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              {training.image && (
                <img src={training.image} alt={training.title} className="w-full rounded-xl shadow-lg" loading="lazy" />
              )}
            </div>
            <div>
              <h1 className="text-section mb-4">{training.title}</h1>
              {training.duration && (
                <span className="inline-block bg-light-bg text-gray-text px-4 py-2 rounded-lg text-sm mb-4">
                  {t('training_page.duration')}: {training.duration}
                </span>
              )}
              <p className="text-gray-text leading-relaxed mb-4">{training.description}</p>
              {training.full_content && (
                <div className="text-gray-text leading-relaxed whitespace-pre-line">{training.full_content}</div>
              )}
            </div>
          </div>
        </FadeInView>
      </div>
      <section className="py-14 bg-light-bg mt-10">
        <div className="max-w-container mx-auto px-5">
          <FadeInView>
            <h2 className="text-section text-center mb-8">{t('home.contact_title')}</h2>
            <ContactForm />
          </FadeInView>
        </div>
      </section>
    </main>
  );
}
