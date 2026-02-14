import Image from "next/image";

interface HeaderProps {
  onBookAppointment: () => void;
}

export default function Header({ onBookAppointment }: HeaderProps) {
  return (
    <header className="relative z-50 glass shadow-sm p-2 md:py-2 transition-all duration-300">
      <div className="text-center max-w-7xl mx-auto md:flex md:items-center md:justify-between md:text-left">
        <div className="md:flex md:items-center md:gap-6">
          <Image
            src="/images/logo.png"
            alt="Naveen Dental Clinic Logo"
            width={400}
            height={150}
            className="h-auto w-auto mx-auto mb-4 md:mb-0 md:mx-0 hover:scale-105 transition-transform duration-300 object-contain"
          />
          <div className="hidden md:block w-px h-16 bg-gray-200 mx-4"></div>
          <a
            href="https://maps.app.goo.gl/4aELnNJE4Vj6RTU7A"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-gray-600 mb-6 md:mb-0 hover:text-brandPurple transition-colors cursor-pointer block tracking-wider leading-relaxed"
          >
            <div className="flex items-center gap-1 mb-1">
              <span className="text-brandPurple">📍</span>
              <span className="uppercase text-[10px] tracking-[0.2em] font-bold text-gray-400">Location</span>
            </div>
            <span className="border-b border-gray-100 hover:border-brandPurple transition-all text-sm">
              Q-7, Princess Road, Model Town 1st, New Delhi – 110033<br />
              <span className="text-gray-400 italic font-normal">(Near Amaira Sweets)</span>
            </span>
          </a>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center md:gap-4">
          <button
            onClick={onBookAppointment}
            className="bg-brandTeal text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-brandTeal/20 hover:scale-105 hover:bg-brandTealDark transition-all duration-300 text-sm tracking-wider uppercase"
          >
            Book Appointment
          </button>
          <a
            href="tel:+919818970718"
            className="bg-white text-brandTeal border-2 border-brandTeal px-8 py-3 rounded-full font-bold shadow-md hover:shadow-lg hover:bg-brandTeal hover:text-white hover:scale-105 transition-all duration-300 text-sm tracking-wider uppercase text-center"
          >
            Call Now
          </a>
        </div>
      </div>
    </header>
  );
}