'use client';

interface BeforeAfterGalleryProps {
  onBookAppointment: () => void;
}

export default function BeforeAfterGallery({ onBookAppointment }: BeforeAfterGalleryProps) {
  const videoData = [
    { path: "/videos/vedio1.mp4", poster: "/videos/vedio1_thumb.png" },
    { path: "/videos/vedio2.mp4", poster: "/videos/vedio2_thumb.png" }
  ];

  return (
    <section className="section-alt section-padding max-w-7xl mx-auto px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16 md:mb-24">
          <div className="uppercase tracking-[0.2em] text-[10px] md:text-sm font-bold text-gray-400 mb-4">
            Patient Success Stories
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-heading tracking-tight leading-tight">
            Witness the <span className="text-gradient-gold">Smile Magic</span>
          </h2>
          <div className="w-24 h-1.5 bg-brandGold mx-auto rounded-full mb-8 opacity-80"></div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 w-full mb-24">
          {videoData.map((video, index) => (
            <div key={index} className="premium-card bg-black h-[300px] md:h-[400px] overflow-hidden group">
              <video
                className="w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-700"
                controls
                playsInline
                preload="metadata"
                poster={video.poster}
              >
                <source src={video.path} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          ))}
        </div>

        {/* CTA Box */}
        <div className="premium-card p-10 md:p-16 text-center bg-white border border-gray-100 shadow-elegant">
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-heading tracking-tight">
            Ready for Your <span className="text-brandTeal">Smile Transformation?</span>
          </h3>
          <p className="text-gray-500 text-lg md:text-xl mb-10 max-w-3xl mx-auto font-light leading-relaxed tracking-tight">
            Join hundreds of satisfied patients who have discovered their confidence with <strong>Dr. Naveen Chauhan</strong>.
            Experience the gold standard in dental implantology today.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={onBookAppointment}
              className="bg-brandTeal text-white px-10 py-5 rounded-full font-bold text-lg shadow-lg hover:shadow-brandTeal/20 hover:-translate-y-1 hover:bg-brandTealDark transition-all"
            >
              Book Private Consultation
            </button>
            <a
              href="tel:+919818970718"
              className="bg-white text-brandTeal border-2 border-brandTeal px-10 py-5 rounded-full font-bold text-lg hover:shadow-brandTeal/10 hover:bg-brandTeal hover:text-white hover:-translate-y-1 transition-all text-center"
            >
              Contact Specialist ☏
            </a>
          </div>
          <p className="text-xs text-gray-400 mt-8 uppercase tracking-[0.2em] font-medium">
            Professional consultation — Includes Digital Implant Assessment
          </p>
        </div>
      </div>
    </section>
  );
}
