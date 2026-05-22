import ContactForm from './ContactForm';

export default function ContactSection() {
  return (
    <section className="py-20">
      <div className="w-full px-5 xl:px-[130px]">
        <div className="bg-gradient-to-b from-[#99B9CA] to-[#003E60] rounded-[20px] p-[40px_60px] flex flex-col lg:flex-row items-start gap-5">
          {/* Left */}
          <div className="flex-1 flex flex-col justify-between gap-[10px] self-stretch">
            <div className="flex flex-col gap-[10px]">
              <span className="text-[#EBEFF2] text-[14px] leading-[120%]">Application</span>
              <h2 className="font-heading text-[40px] leading-[100%] text-white uppercase">
                We are always<br />in touch
              </h2>
              <p className="text-white text-[16px] leading-[120%] max-w-[570px]">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="tel:+4963120561100"
                className="inline-flex items-center gap-[10px] bg-[#EBEFF2] rounded-[10px] px-5 py-[15px] text-[#000508] text-[16px] leading-[120%] hover:brightness-95 transition-all"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="2" stroke="#000508" strokeWidth="1" />
                  <path d="M3 11h18M11 3v18" stroke="#000508" strokeWidth="1" />
                </svg>
                +49 631 20561-100
              </a>
              <a
                href="mailto:info@brawosystems.com"
                className="inline-flex items-center gap-[10px] bg-[#EBEFF2] rounded-[10px] px-5 py-[15px] text-[#000508] text-[16px] leading-[120%] hover:brightness-95 transition-all"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="6" width="16" height="12" rx="2" stroke="#000508" strokeWidth="1" />
                  <path d="M4 8l8 5 8-5" stroke="#000508" strokeWidth="1" />
                </svg>
                info@brawosystems.com
              </a>
            </div>
          </div>

          {/* Right */}
          <div className="w-full lg:w-[697px]">
            <ContactForm variant="dark" showConsent />
          </div>
        </div>
      </div>
    </section>
  );
}
