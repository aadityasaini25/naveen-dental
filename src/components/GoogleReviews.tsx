import Image from "next/image";

export default function GoogleReviews() {
  const reviews = [
    {
      name: "Preeti sharma",
      initials: "PS",
      date: "6 months ago",
      review: "The doctor's treatment is very good and remain humble all the time. The best part is the availability of doctor to the patient all the time. The staff is also very caring and humble. The severe pain is resolve by the doctor in one go. So, I am thankful to Doctor Naveen and his team for treatment."
    },
    {
      name: "Pradeep Kumar",
      initials: "PK",
      date: "1 months ago",
      review: "We have visited Naveen Dental clinic center in model town for my mother dencer. As we are stay in abu dhabi UAE and came to delhi for short time and we needed denture in two days on urgent basis we request to the doctor amd he helped us made the denture in 2 days.we highly recommend to visit this place if you want to get treatment regarding your teeth."
    },
    {
      name: "Soumita Banerjee",
      initials: "SB",
      date: "8 months ago",
      review: "My experience was very good... before extraction my tooth I was nervous...Doctor took time and when I was calm then he started extraction...after extraction I m completely ok Highly recommend"
    },
    {
      name: "Ansh Guliani",
      initials: "AG",
      date: "6 months ago",
      review: "Such a best advice and a best treatment i had here all staff are so helpful and so kind very happy to have my treatment here in a syatemstic manner ... my case was so bad that no one can handle this ... but Mr.Naveen sir handled it carefully and make me laugh like i was before through his hard work and skills so happy with the service ......"
    }
  ];

  return (
    <section className="section-alt section-padding px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <div className="inline-block bg-white p-6 rounded-[32px] shadow-elegant mb-10 group hover:scale-105 transition-transform duration-500">
            <Image
              src="/images/google.png"
              alt="Google Logo"
              width={160}
              height={60}
              className="mx-auto object-contain"
            />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-gray-950 tracking-tight">
            What Our Patients <span className="text-gradient-gold">Experience</span>
          </h2>
          <div className="w-24 h-1.5 bg-brandGold mx-auto rounded-full mt-8 opacity-80"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="premium-card p-8 flex flex-col items-start h-full">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-brandPurple to-teal-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg transform -rotate-3 group-hover:rotate-0 transition-transform duration-500">
                  {review.initials}
                </div>
                <div>
                  <h3 className="font-heading font-bold text-gray-900 text-lg leading-tight">{review.name}</h3>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mt-1">{review.date}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-brandGold text-lg">★</span>
                ))}
              </div>

              <div className="relative">
                <span className="absolute -top-4 -left-2 text-6xl text-gray-100 font-serif -z-10 select-none">“</span>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed font-light tracking-tight italic">
                  {review.review}
                </p>
                <div className="w-12 h-0.5 bg-gray-100 mt-6 md:mt-8"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-gray-400 text-sm md:text-base font-light tracking-widest uppercase">
            Over <strong>500+ Verified 5-Star Reviews</strong> on Google
          </p>
        </div>
      </div>
    </section>
  );
}