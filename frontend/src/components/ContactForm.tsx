import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { submitContact } from '../api/endpoints';

const getSchema = (consentRequired: boolean) =>
  z.object({
    name: z.string().min(1, 'Required field'),
    email: z.string().min(1, 'Required field').email('Invalid email'),
    phone: z.string().min(1, 'Required field'),
    message: z.string().optional(),
    ...(consentRequired ? { consent: z.literal(true, { message: 'Consent required' }) } : {}),
  });

interface ContactFormProps {
  className?: string;
  showMessage?: boolean;
  showConsent?: boolean;
  variant?: 'light' | 'dark';
}

export default function ContactForm({ className, showMessage, showConsent = true, variant = 'dark' }: ContactFormProps) {
  const isDark = variant === 'dark';

  const schema = getSchema(showConsent);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<ReturnType<typeof getSchema>>>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: z.infer<ReturnType<typeof getSchema>>) => {
    try {
      await submitContact({
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: data.message || 'Website request',
      });
      toast.success('Message sent');
      reset();
    } catch {
      toast.error('Send error');
    }
  };

  const inputBase = isDark
    ? 'w-full rounded-[10px] border border-[#E4E7EA] bg-transparent px-5 py-[15px] text-[16px] leading-[120%] text-white placeholder-[#E4E7EA] transition-all duration-200 focus:border-white/50 focus:outline-none'
    : 'w-full rounded-[10px] border border-[#E4E7EA] bg-white px-5 py-[15px] text-[16px] leading-[120%] text-[#333] placeholder-[#E4E7EA] transition-all duration-200 focus:border-[#FD9D00]/50 focus:ring-2 focus:ring-[#FD9D00]/10 focus:outline-none';

  const labelBase = isDark
    ? 'text-[#E4E7EA] text-[12px]'
    : 'text-[#99A3AA] text-[12px]';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`w-full flex flex-col gap-5 ${className || ''}`}>
      <div className="flex flex-col gap-[10px]">
        <div>
          <input {...register('name')} placeholder="Name" className={inputBase} />
          {errors.name && <p className="mt-1 text-[11px] text-[#E53E3E]">{errors.name.message}</p>}
        </div>
        <div>
          <input {...register('phone')} placeholder="Phone" className={inputBase} />
          {errors.phone && <p className="mt-1 text-[11px] text-[#E53E3E]">{errors.phone.message}</p>}
        </div>
        <div>
          <input {...register('email')} placeholder="Mail" className={inputBase} />
          {errors.email && <p className="mt-1 text-[11px] text-[#E53E3E]">{errors.email.message}</p>}
        </div>
        {showMessage && (
          <div>
            <textarea {...register('message')} placeholder="Message" rows={4} className={`${inputBase} resize-none`} />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-[10px]">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center font-medium transition-all duration-300 rounded-[10px] bg-[#FD9D00] text-white px-[60px] py-5 text-[16px] leading-[120%] hover:brightness-110 disabled:opacity-50"
        >
          {isSubmitting ? 'Sending...' : 'Send'}
        </button>
        {showConsent && (
          <div>
            <label className="flex items-start gap-[10px] cursor-pointer">
              <input type="checkbox" {...register('consent')} className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? 'accent-white' : 'accent-[#FD9D00]'}`} />
              <span className={`${labelBase} leading-[120%]`}>By clicking the button, you consent to the processing of personal data in accordance with the privacy policy.</span>
            </label>
            {errors.consent && <p className="mt-1 text-[11px] text-[#E53E3E]">{errors.consent.message}</p>}
          </div>
        )}
      </div>
    </form>
  );
}
