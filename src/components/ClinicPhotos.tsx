import Image from 'next/image';

interface ClinicPhotosProps {
  onBookAppointment: () => void;
}

export default function ClinicPhotos({ onBookAppointment }: ClinicPhotosProps) {
  const photos = [
    '/images/clinic/2021-02-11.jpg',
    '/images/clinic/2021-02-11-2.jpg',
    '/images/clinic/2022-08-09.jpg',
    '/images/clinic/6961dfb147663a1500857b38.jpg.avif'
  ];

  return (
    <section className="section-alt section-padding px-4 md:px-8 lg:px-12 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <div className="uppercase tracking-[0.2em] text-[10px] md:text-sm font-bold text-gray-400 mb-4">Our Facility</div>
          <h2 className="text-3xl md:text-6xl font-bold mb-6 font-heading text-gray-950 tracking-tight">
            Our <span className="text-gradient-gold">State-of-the-Art</span> Clinic
          </h2>
          <div className="w-24 h-1.5 bg-brandGold mx-auto rounded-full mb-8 opacity-80"></div>
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed tracking-tight">
            Step into <strong>Naveen Dental Clinic</strong> and experience world-class dental care in a modern, sophisticated environment designed for your comfort.
          </p>
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-20">
          {photos.map((img, i) => (
            <div
              key={i}
              className="premium-card h-80 md:h-[450px] lg:h-[550px] relative overflow-hidden border-8 border-white"
            >
              <Image
                src={img}
                alt={`Naveen Dental Clinic Interior ${i + 1}`}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={onBookAppointment}
            className="bg-brandPurple text-white py-5 px-12 rounded-full font-bold text-xl shadow-elegant hover:shadow-brandPurple/20 hover:-translate-y-1 transition-all active:scale-[0.98]"
          >
            Schedule a Personal Tour
          </button>
        </div>
      </div>
    </section>
  );
} 