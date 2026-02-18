import Image from "next/image";

interface HeaderProps {
  onBookAppointment: () => void;
}

export default function Header({ onBookAppointment }: HeaderProps) {
  return (
    <header className="relative z-50 glass shadow-sm p-2 transition-all duration-300">
      <div className="text-center max-w-7xl mx-auto md:flex md:items-center md:justify-between md:text-left">
        <div className="md:flex md:items-center md:gap-4">
          <Image
            src="/images/logo1.png"
            alt="Naveen Dental Clinic Logo"
            width={414}
            height={414}
            className="h-24 md:h-36 w-auto mx-auto mb-2 md:mb-0 md:mx-0 hover:scale-105 transition-transform duration-300 object-contain"
          />
          <div className="hidden md:block w-px h-12 bg-gray-200 mx-3"></div>
          <a
            href="https://maps.app.goo.gl/4aELnNJE4Vj6RTU7A"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-gray-600 mb-2 md:mb-0 hover:text-brandPurple transition-colors cursor-pointer block tracking-wider leading-relaxed"
          >
            <div className="flex items-center gap-1 mb-0.5 justify-center md:justify-start">
              <span className="text-brandPurple">📍</span>
              <span className="uppercase text-[10px] tracking-[0.2em] font-bold text-gray-400">Location</span>
            </div>
            <span className="border-b border-gray-100 hover:border-brandPurple transition-all text-xs block">
              Q-7, Princess Road, Model Town 1st, New Delhi – 110033
            </span>
          </a>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 justify-center md:gap-3">
          <button
            onClick={onBookAppointment}
            className="bg-primary text-gray-950 px-5 py-2 rounded-full font-bold shadow-md hover:shadow-primary/20 hover:scale-105 hover:bg-primary-hover transition-all duration-300 text-xs tracking-wider uppercase"
          >
            Book Appointment
          </button>
          <a
            href="tel:+919818970718"
            className="bg-white text-primary border border-primary px-5 py-2 rounded-full font-bold shadow-sm hover:shadow-md hover:bg-primary hover:text-gray-950 hover:scale-105 transition-all duration-300 text-xs tracking-wider uppercase text-center"
          >
            Call Now
          </a>
        </div>
      </div>
    </header>
  );
}