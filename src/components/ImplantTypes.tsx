import Image from "next/image";

export default function ImplantTypes() {
  const implantData = [
    {
      title: "Single Implants",
      image: "/images/implant/single.png",
      description: "A Single dental implant crown is your ideal solution. It will:",
      benefits: [
        "Look and function just like a natural tooth",
        "Restore your natural chewing ability",
        "Preserve the underlying bone",
        "Save your money in the long run"
      ]
    },
    {
      title: "Multiple Implants",
      image: "/images/implant/Multiple.png",
      description: "A Multi-implant bridge. It is ideal for filling medium-sized gaps in your smile.",
      benefits: [
        "Exceptional Strength",
        "A Permanent solution",
        "Bone Preservation",
        "A life long replacement for your natural teeth"
      ]
    },
    {
      title: "Implant-Supported Dentures",
      image: "/images/implant/supported.png",
      description: "offer a stable alternative to regular dentures.",
      benefits: [
        "Snap into place over 2-4 implants",
        "Help prevent bone loss",
        "Vastly improve your chewing and confidence"
      ]
    },
    {
      title: "All-on-X Implants",
      image: "/images/implant/all_in.png",
      description: "All-on-X Dental Implants provide complete mouth rehabilitation with extra stability and support:",
      benefits: [
        "Resistant to wear and stains",
        "A permanent solution that does not need removal",
        "Custom-designed to attach securely to 4-6 implants per arch",
        "It looks natural and strong enough to eat hard food"
      ]
    }
  ];

  return (
    <section className="section-padding px-4 md:px-8">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-6xl font-bold mb-6 font-heading text-gray-950 tracking-tight">
            Advanced <span className="text-gradient-gold">Dental Implants</span>
          </h2>
          <div className="w-24 h-1.5 bg-brandGold mx-auto rounded-full mb-8 opacity-80"></div>
          <p className="text-gray-500 text-lg md:text-xl font-light tracking-tight max-w-2xl mx-auto leading-relaxed">
            At Naveen Dental Clinic, we bring together the finest specialized care to restore your smile with absolute precision.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {implantData.map((implant, index) => (
            <div
              key={index}
              className="premium-card p-8 flex flex-col h-full"
            >
              <div className="relative bg-gray-50 rounded-[24px] mb-8 h-56 flex items-center justify-center overflow-hidden border border-gray-100/50 group-hover:border-primary/20 transition-all duration-500">
                <Image
                  src={implant.image}
                  alt={implant.title}
                  fill
                  className="object-contain p-6 group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              <h3 className="font-heading font-bold text-center mb-4 text-2xl text-gray-900 tracking-tight leading-tight">
                {implant.title}
              </h3>

              <p className="text-center mb-8 text-sm text-gray-500 leading-relaxed font-light min-h-[60px]">
                {implant.description}
              </p>

              <div className="mt-auto">
                <ul className="space-y-4">
                  {implant.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-4 text-sm text-gray-600">
                      <div className="w-5 h-5 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-primary text-[10px] font-bold">✓</span>
                      </div>
                      <span className="font-light leading-snug">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}