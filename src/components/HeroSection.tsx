import Image from "next/image";

interface HeroSectionProps {
  onBookAppointment: () => void;
}

export default function HeroSection({ onBookAppointment }: HeroSectionProps) {
  return (
    <section className="relative section-padding max-w-7xl mx-auto overflow-hidden px-4 md:px-8">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brandPurple/5 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>

      <div className="text-center mb-16 md:mb-24">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight text-gray-900 font-heading">
          Transform Your Smile With<br />
          <span className="text-gradient-gold">Naveen Dental Clinic</span>
        </h1>
        <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-light">
          Experience world-class dental care with <strong>Dr. Naveen Chauhan</strong>.
          Specialized in painless implants and advanced orthodontics.
        </p>
      </div>

      <div className="lg:flex lg:items-center lg:gap-16 mb-20">
        <div className="relative rounded-[32px] aspect-[9/16] md:aspect-video lg:aspect-auto lg:h-[550px] mb-12 lg:mb-0 lg:flex-1 overflow-hidden shadow-elegant border-8 border-white group hover:scale-[1.01] transition-all duration-700">
          <div className="bg-black w-full h-full flex items-center justify-center">
            <video
              className="w-full h-full object-contain"
              src="/videos/vedio3.mp4"
              poster="/videos/vedio3_thumb.png"
              autoPlay
              muted
              loop
              playsInline
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        {/* Special Offer Section */}
        <div className="lg:flex-1 relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-brandPurple to-primary rounded-[32px] blur-xl opacity-10 group-hover:opacity-20 transition duration-1000"></div>
          <div className="relative bg-gray-950 p-8 md:p-12 rounded-[32px] text-center shadow-elegant border border-gray-800">
            <h2 className="text-2xl md:text-4xl font-bold mb-4 tracking-tight text-white font-heading italic">Advanced Dental Implants</h2>
            <div className="w-20 h-1.5 bg-brandGold mx-auto rounded-full mb-8 opacity-80"></div>

            <div className="space-y-5 mb-10">
              <div className="flex items-center gap-4 text-left">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/10">
                  <span className="text-brandGold font-bold">✓</span>
                </div>
                <p className="text-lg text-gray-300 font-medium tracking-tight">Long-lasting, Lifetime Teeth Solutions</p>
              </div>
              <div className="flex items-center gap-4 text-left">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/10">
                  <span className="text-brandGold font-bold">✓</span>
                </div>
                <p className="text-lg text-gray-300 font-medium tracking-tight">Absolutely Painless Procedures</p>
              </div>
              <div className="flex items-center gap-4 text-left">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/10">
                  <span className="text-brandGold font-bold">✓</span>
                </div>
                <p className="text-lg text-gray-300 font-medium tracking-tight">Easy EMI Options Available</p>
              </div>
            </div>


            <button
              onClick={onBookAppointment}
              className="w-full bg-brandGold text-gray-950 px-8 py-5 rounded-[20px] text-lg font-bold shadow-xl hover:shadow-brandGold/20 hover:scale-[1.02] transition-all duration-300 group"
            >
              <div className="flex items-center justify-center gap-3">
                <span className="text-gray-950">✨ Book Free Consult</span>
                <span className="group-hover:translate-x-1 transition-transform text-gray-950">→</span>
              </div>
              <div className="text-xs font-bold mt-1 opacity-70 uppercase tracking-widest text-gray-900">Start Your Journey Today</div>
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-5 mb-24 md:flex-row md:justify-center">
        <button
          onClick={onBookAppointment}
          className="bg-primary text-gray-950 py-5 px-12 rounded-full font-bold text-xl shadow-elegant hover:shadow-primary/20 hover:-translate-y-1 hover:bg-primary-hover transition-all md:min-w-[280px]"
        >
          Book Consultation
        </button>
        <a
          href="tel:+919818970718"
          className="bg-white text-primary border-2 border-primary py-5 px-12 rounded-full font-bold text-xl text-center shadow-sm hover:shadow-elegant hover:bg-primary hover:text-gray-950 hover:-translate-y-1 transition-all md:min-w-[280px]"
        >
          Call Specialist ☏
        </a>
      </div>

      {/* Why Choose Us Section */}
      <div className="mb-24">
        <h3 className="text-3xl md:text-5xl font-bold text-center text-gray-900 mb-12 font-heading">
          Why choose <span className="text-gradient-gold">Naveen Dental Clinic?</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: "/images/heroicons/Experience.png", title: "18 Years Experience", desc: "Clinical excellence & trusted results" },
            { icon: "/images/heroicons/premium.png", title: "Premium Implants", desc: "International Quality Standards" },
            { icon: "/images/heroicons/team.png", title: "Expert Orthodontist", desc: "Specialized care by Dr. Naveen Chauhan" },
            { icon: "/images/heroicons/sterilization.png", title: "100% Sterilization", desc: "Highest Safety & Hygiene Standards" },
            { icon: "/images/heroicons/tech.png", title: "Advanced Tech", desc: "Modern Digital Dentistry Equipment" },
            { icon: "/images/heroicons/painless.png", title: "Painless Treatment", desc: "Patient-first medical experience" }
          ].map((usp, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-elegant hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="bg-primary-light w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-3 transition-all duration-500">
                <Image src={usp.icon} alt={usp.title} width={40} height={40} className="w-10 h-10 object-contain" />
              </div>
              <h4 className="font-heading font-bold text-xl text-gray-900 mb-3 leading-tight">{usp.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed font-light">{usp.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-950 p-8 md:p-16 rounded-[40px] md:max-w-5xl md:mx-auto shadow-elegant border border-gray-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brandGold/5 rounded-full blur-3xl"></div>
        <h3 className="font-heading font-bold text-brandGold mb-10 text-3xl text-center border-b border-white/5 pb-6 tracking-tight">Our Commitment to Excellence</h3>
        <ul className="grid md:grid-cols-2 gap-8 relative z-10">
          {[
            "18 Years of Excellence in implant surgery with 10,000+ successful implants.",
            "Strict F.D.A. guidelines for total infection control.",
            "Ensuring patients keep their teeth strong & healthy forever.",
            "Focus on preventive care and regular checkups.",
            "Belief in thorough patient education.",
            "Practice built on satisfied patient referrals."
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="text-brandGold text-2xl mt-1">★</span>
              <span className="text-base text-gray-300 leading-relaxed font-light">{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center relative z-10">
          <button
            onClick={onBookAppointment}
            className="bg-brandGold text-gray-950 py-5 px-12 rounded-2xl font-bold text-xl shadow-lg hover:shadow-brandGold/20 hover:scale-[1.02] transition-all w-full md:w-auto tracking-tight"
          >
            Request a Call Back Today ➤
          </button>
          <small className="block mt-4 text-gray-500 text-sm font-bold tracking-widest uppercase">
            Professional Consultation & Digital Scan Included
          </small>
        </div>
      </div>
    </section>
  );
}