interface StickyCtaProps {
  isVisible: boolean;
  onBookAppointment: () => void;
}

export default function StickyCTA({ isVisible, onBookAppointment }: StickyCtaProps) {
  if (!isVisible) return null;

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
      <div className="mx-4 mb-4">
        <div className="max-w-7xl mx-auto glass shadow-elegant border border-white/20 rounded-[32px] p-4 md:p-6 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brandPurple via-brandGold to-primary"></div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="text-center md:text-left">
              <h3 className="font-heading font-bold text-lg md:text-xl text-gray-900 leading-tight">
                Ready to Transform Your <span className="text-brandPurple">Smile?</span>
              </h3>
              <p className="text-xs md:text-sm text-gray-500 font-light tracking-wide mt-1 uppercase">
                Professional Consultation & Digital scan with <span className="text-brandGold font-bold">Dr. Naveen Chauhan</span>
              </p>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <button
                onClick={onBookAppointment}
                className="flex-1 md:flex-none bg-primary text-gray-950 px-8 py-4 rounded-2xl font-bold text-sm shadow-lg hover:shadow-primary/20 transition-all active:scale-[0.98] uppercase tracking-wider hover:bg-primary-hover"
              >
                Book Appointment
              </button>
              <a
                href="tel:+919818970718"
                className="flex-1 md:flex-none bg-white text-gray-900 border border-gray-100 px-8 py-4 rounded-2xl font-bold text-sm shadow-sm hover:shadow-md transition-all active:scale-[0.98] text-center uppercase tracking-wider"
              >
                Call Specialist 📞
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 