import { useState } from 'react';

interface StickyCtaProps {
  isVisible: boolean;
  onBookAppointment: () => void;
}

export default function StickyCTA({ isVisible, onBookAppointment }: StickyCtaProps) {
  const [isMinimized, setIsMinimized] = useState(false);

  if (!isVisible) return null;

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
      <div className={`mx-4 mb-4 transition-all duration-300 ${isMinimized ? 'w-auto inline-block float-right' : ''}`}>
        <div className={`max-w-7xl mx-auto glass shadow-elegant border border-white/20 rounded-[32px] overflow-hidden relative transition-all duration-300 ${isMinimized ? 'p-2 rounded-full' : 'p-4 md:p-6'}`}>
          <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brandPurple via-brandGold to-primary ${isMinimized ? 'hidden' : ''}`}></div>

          {/* Toggle Button */}
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="absolute top-2 right-2 z-20 p-2 text-gray-500 hover:text-gray-900 transition-colors bg-white/50 rounded-full hover:bg-white/80 backdrop-blur-sm"
            aria-label={isMinimized ? "Expand" : "Minimize"}
          >
            {isMinimized ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </button>

          {isMinimized ? (
            <div className="flex items-center gap-2 pr-8 pl-2">
              <span className="text-sm font-bold text-gray-900 whitespace-nowrap">Book Now</span>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 pr-8 md:pr-0">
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
          )}
        </div>
      </div>
    </div>
  );
} 