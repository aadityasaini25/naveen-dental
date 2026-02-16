interface CTABoxProps {
  onBookAppointment: () => void;
}

export default function CTABox({ onBookAppointment }: CTABoxProps) {
  return (
    <section className="section-padding max-w-7xl mx-auto px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="premium-card p-10 md:p-16 text-center bg-gray-950 border border-gray-800 shadow-elegant relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brandGold/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-brandPurple/10 rounded-full blur-2xl"></div>

          <h2 className="text-2xl md:text-4xl font-bold text-white mb-6 font-heading tracking-tight italic">
            Professional Dental Implant Services
          </h2>
          <div className="w-16 h-1 bg-brandGold mx-auto rounded-full mb-10 opacity-60"></div>

          <p className="text-xl md:text-2xl text-gray-200 mb-8 font-light tracking-tight leading-relaxed underline decoration-brandGold/40 underline-offset-8">
            Professional Consultation & Digital scan with our Lead Implantologist, <strong>Dr. Naveen Chauhan</strong>.
          </p>

          <div className="bg-white/5 inline-block px-6 py-2 rounded-full border border-white/10 mb-12">
            <p className="text-brandGold font-bold text-sm tracking-[0.2em] uppercase">
              Exclusive Offer — Limited to First 10 Patients
            </p>
          </div>

          <div className="max-w-md mx-auto relative z-10">
            <button
              onClick={onBookAppointment}
              className="w-full bg-primary text-gray-950 py-5 rounded-[20px] font-bold text-xl hover:scale-[1.02] transition-all shadow-xl active:scale-[0.98] hover:bg-primary-hover hover:shadow-primary/20"
            >
              Request a Call back ➤
            </button>
            <small className="block mt-4 text-gray-400 uppercase tracking-widest text-[10px] font-bold">
              Professional consultation • Comprehensive Implant Assessment
            </small>
          </div>
        </div>
      </div>
    </section>
  );
} 