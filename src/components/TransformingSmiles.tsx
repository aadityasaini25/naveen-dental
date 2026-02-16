import Image from 'next/image';

interface TransformingSmilesProps {
  onBookAppointment: () => void;
}

export default function TransformingSmiles({ onBookAppointment }: TransformingSmilesProps) {
  return (
    <section className="section-padding max-w-7xl mx-auto px-4 md:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading text-gray-900">
          Transforming Smiles
        </h2>
        <div className="w-24 h-1.5 bg-brandGold mx-auto rounded-full mb-6 opacity-80"></div>
        <p className="text-gray-500 text-lg md:text-xl font-light tracking-tight max-w-2xl mx-auto">
          Witness the life-changing results of our <span className="text-primary font-medium">Painless Dental Implants</span>.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-20">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="premium-card p-6 md:p-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center">
                <div className="bg-gray-50 rounded-2xl p-2 w-full border border-gray-100">
                  <div className="relative w-full aspect-square md:aspect-video lg:aspect-square overflow-hidden rounded-xl">
                    <Image
                      src={`/images/results/${i}before.png`}
                      alt={`Before Smile ${i}`}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>
                <span className="text-xs mt-3 uppercase tracking-widest text-gray-400 font-bold">Before</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-primary-light/30 rounded-2xl p-2 w-full border border-primary/20">
                  <div className="relative w-full aspect-square md:aspect-video lg:aspect-square overflow-hidden rounded-xl shadow-inner">
                    <Image
                      src={`/images/results/${i}after.png`}
                      alt={`After Smile ${i}`}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>
                <span className="text-xs mt-3 uppercase tracking-widest text-primary font-bold">After</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-950 rounded-[40px] p-8 md:p-16 text-center max-w-4xl mx-auto shadow-elegant overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brandGold/10 rounded-full blur-2xl"></div>
        <h3 className="text-2xl md:text-4xl font-bold mb-6 text-white font-heading">Ready for your transformation?</h3>
        <p className="text-gray-400 text-lg mb-10 font-light leading-relaxed">
          Ready to witness the life-changing before-and-after journey?<br />
          Explore the magic of your potential new smile today with a <strong>free consultation</strong>.
        </p>

        <div className="max-w-md mx-auto relative z-10">
          <div className="bg-white/5 rounded-3xl overflow-hidden mb-8 border border-white/10 group aspect-video">
            <video
              src="/videos/2.mp4"
              controls
              className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
              poster="/videos/1-thumbnail.jpg"
            >
              Your browser does not support the video tag.
            </video>
          </div>
          <button
            onClick={onBookAppointment}
            className="w-full bg-primary text-gray-950 py-5 rounded-[20px] font-bold text-xl hover:scale-[1.02] hover:bg-primary-hover transition-all shadow-xl hover:shadow-primary/20 active:scale-[0.98]"
          >
            Request a Call back ➤
          </button>
          <small className="block mt-4 text-gray-500 uppercase tracking-widest text-xs font-bold">
            Professional Consultation & Digital scan
          </small>
        </div>
      </div>
    </section>
  );
}