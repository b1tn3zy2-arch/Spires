import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { submitContact } from '../../../api/endpoints';

const schema = z.object({
  name: z.string().min(1, 'Required'),
  phone: z.string().min(1, 'Required'),
  email: z.string().min(1, 'Required').email('Invalid email'),
  consent: z.literal(true, { message: 'Consent is required' }),
});

type FormValues = z.infer<typeof schema>;

export default function ApplicationSection() {
  const { t } = useTranslation();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await submitContact({ name: data.name, email: data.email, phone: data.phone, message: 'Application from website' });
      toast.success('Message sent');
      reset();
    } catch {
      toast.error('Error sending message');
    }
  };

  const fieldClass =
    'w-full flex flex-row items-center px-5 py-[15px] border border-[#E4E7EA] rounded-[10px] bg-transparent text-white placeholder-[#E4E7EA] text-[16px] leading-[120%] focus:outline-none focus:border-primary';

  return (
    <section className="w-full px-5 xl:px-[130px]">
      <div
        className="flex flex-col lg:flex-row items-start gap-5 px-[60px] py-10 rounded-[20px]"
        style={{
          background: 'linear-gradient(254.94deg, #99B9CA -44.31%, #003E60 90.72%)',
        }}
      >
        {/* Left column */}
        <div className="flex-1 flex flex-col justify-between gap-[10px] self-stretch">
          <div className="flex flex-col gap-[10px]">
            <span className="text-[#EBEFF2] text-[14px] leading-[120%]">
              [ {t('home.application_label')} ]
            </span>
            <h2 className="font-heading text-[40px] leading-[100%] uppercase text-white">
              {t('home.contact_title')}
            </h2>
            <p className="text-[16px] leading-[120%] text-white max-w-[570px]">
              {t('home.contact_description')}
            </p>
          </div>
          <div className="flex flex-row gap-5">
            <a
              href="tel:+4963120561100"
              className="inline-flex items-center gap-[10px] bg-[#EBEFF2] rounded-[10px] px-5 py-[15px] text-[#000508] text-[16px] leading-[120%] hover:brightness-110 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +49 631 20561-100
            </a>
            <a
              href="mailto:info@brawosystems.com"
              className="inline-flex items-center gap-[10px] bg-[#EBEFF2] rounded-[10px] px-5 py-[15px] text-[#000508] text-[16px] leading-[120%] hover:brightness-110 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              info@brawosystems.com
            </a>
          </div>
        </div>

        {/* Right - form */}
        <form onSubmit={handleSubmit(onSubmit)} className="w-[697px] flex flex-col gap-5 shrink-0">
          <div className="flex flex-col gap-[10px]">
            <input {...register('name')} placeholder={t('form.name')} className={fieldClass} />
            {errors.name && <span className="text-[#E53E3E] text-xs">{errors.name.message}</span>}
            <input {...register('phone')} placeholder={t('form.phone')} className={fieldClass} />
            {errors.phone && <span className="text-[#E53E3E] text-xs">{errors.phone.message}</span>}
            <input {...register('email')} placeholder={t('form.email')} className={fieldClass} />
            {errors.email && <span className="text-[#E53E3E] text-xs">{errors.email.message}</span>}
          </div>
          <div className="flex flex-col gap-[10px]">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center px-[60px] py-5 bg-primary text-white rounded-[10px] text-[16px] leading-[120%] hover:brightness-110 transition-all disabled:opacity-50"
            >
              {isSubmitting ? t('form.sending') : t('form.submit')}
            </button>
            <label className="flex items-center gap-[10px] cursor-pointer">
              <input type="checkbox" {...register('consent')} className="w-4 h-4 border border-[#E4E7EA] rounded-[2px] accent-primary" />
              <span className="text-[12px] leading-[120%] text-[#E4E7EA]">
                {t('form.consent')}
              </span>
            </label>
            {errors.consent && <span className="text-[#E53E3E] text-xs">{errors.consent.message}</span>}
          </div>
        </form>
      </div>
    </section>
  );
}
