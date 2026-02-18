import Image from "next/image";

interface DoctorProfileProps {
  onBookAppointment: () => void;
}

export default function DoctorProfile({ onBookAppointment }: DoctorProfileProps) {
  return (
    <section className="section-padding px-4 md:px-8 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-6xl font-bold mb-6 font-heading text-gray-950 tracking-tight">
            Meet The <span className="text-gradient-gold">Expert</span>
          </h2>
          <div className="w-24 h-1.5 bg-brandGold mx-auto rounded-full mb-8 opacity-80"></div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          {/* Image Side */}
          <div className="w-full md:w-5/12 flex justify-center">
            <div className="relative w-full max-w-md aspect-[3/4] rounded-[40px] overflow-hidden shadow-elegant border-[10px] border-white ring-1 ring-gray-100 group">
              <Image
                src="/images/doctor.png"
                alt="Dr. Naveen Chauhan"
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-1000"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-gray-900/60 to-transparent h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full md:w-7/12 text-center md:text-left">
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 font-heading tracking-tight">
              Dr. Naveen Chauhan
            </h3>
            <p className="text-primary font-bold text-sm md:text-base uppercase tracking-[0.2em] mb-8 font-medium">
              Lead Implantologist & Dental Architect
            </p>

            <div className="space-y-6 text-gray-600 text-lg md:text-xl leading-relaxed font-light tracking-tight">
              <p>
                <strong>Specialist in Advanced Dental Implants & Regenerative Dentistry</strong>
              </p>
              <p>
                With over <strong className="text-gray-950 font-medium">18 years of clinical excellence</strong>, Dr. Naveen Chauhan has transformed thousands of lives. Having successfully placed <strong className="text-gray-950 font-medium">10,000+ dental implants</strong>, he is recognized as a master of precision in New Delhi.
              </p>
              <p>
                Dr. Chauhan specializes in <strong>absolutely painless procedures</strong>, ensuring that your journey to a perfect smile is as comfortable as it is life-changing. His expertise in minimally invasive techniques sets a new benchmark for dental care.
              </p>

              <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-white my-8 shadow-sm">
                <p className="italic text-gray-500 font-light text-base md:text-lg flex items-center gap-3">
                  <span className="text-2xl opacity-50">📍</span>
                  <span>Naveen Dental Clinic — Q-7, Princess Road, Model Town 1st, New Delhi</span>
                </p>
              </div>

              <p>
                Dr. Chauhan’s philosophy centers on <strong>Patient Education</strong> and <strong>Preventive Excellence</strong>. Every treatment is custom-designed to restore not just your teeth, but your ultimate confidence for a lifetime.
              </p>
            </div>

            <div className="mt-12">
              <button
                onClick={onBookAppointment}
                className="bg-primary text-gray-950 py-5 px-12 rounded-full font-bold text-xl shadow-elegant hover:shadow-primary/20 hover:-translate-y-1 transition-all active:scale-[0.98] hover:bg-primary-hover"
              >
                Book Private Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}