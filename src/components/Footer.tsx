import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-gray-800 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <Image
            src="/images/logo.png"
            alt="Naveen Dental Clinic"
            width={400}
            height={160}
            className="mx-auto mb-8 h-auto max-h-32 w-auto brightness-110 grayscale invert opacity-90 hover:opacity-100 transition-all object-contain"
          />
          <p className="text-gray-400 text-base max-w-2xl mx-auto font-light leading-relaxed">
            Excellence in implantology with a personal touch. <br />
            Specialized care for your perfect smile with <strong>18 years of experience</strong> by <strong>Dr. Naveen Chauhan</strong>.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 text-center md:text-left mb-16">
          <div className="group">
            <h3 className="font-heading font-bold text-white mb-6 text-xl tracking-tight border-b border-gray-800 pb-3 inline-block md:block md:w-full group-hover:text-brandGold transition-colors">Contact Us</h3>
            <div className="flex flex-col gap-2 mb-3">
              <a href="tel:+919818970718" className="block text-white font-bold text-2xl hover:text-brandGold transition-colors tracking-tight">+91 9818970718</a>
            </div>
            <p className="text-gray-400 font-medium tracking-wide">Naveen Dental Clinic</p>
            <a href="mailto:drnaveenchauhan17@gmail.com" className="text-sm text-gray-500 hover:text-brandGold transition-colors mt-2 block italic">drnaveenchauhan17@gmail.com</a>
          </div>

          <div className="group">
            <h3 className="font-heading font-bold text-white mb-6 text-xl tracking-tight border-b border-gray-800 pb-3 inline-block md:block md:w-full group-hover:text-brandGold transition-colors">Open Hours</h3>
            <div className="text-gray-400 space-y-3">
              <div className="flex items-start justify-center md:justify-start gap-3">
                <span className="text-brandGold text-xl mt-0.5">🕒</span>
                <div className="text-left text-sm md:text-base leading-relaxed">
                  <p><span className="font-bold text-gray-200">Mon–Sat:</span> 10:00 AM – 2:00 PM<br /><span className="ml-0 md:ml-0 px-0">3:30 PM – 8:30 PM</span></p>
                  <p className="mt-2"><span className="font-bold text-gray-200">Sunday:</span> 10:30 AM – 2:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="group">
            <h3 className="font-heading font-bold text-white mb-6 text-xl tracking-tight border-b border-gray-800 pb-3 inline-block md:block md:w-full group-hover:text-brandGold transition-colors">Location</h3>
            <a
              href="https://maps.app.goo.gl/4aELnNJE4Vj6RTU7A"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-brandGold transition-all cursor-pointer block leading-relaxed group-hover:-translate-y-1"
            >
              <div className="flex items-start justify-center md:justify-start gap-3">
                <span className="text-2xl mt-0.5 opacity-80">📍</span>
                <span className="text-gray-300">
                  Q-7, Princess Road, Model Town 1st,<br />
                  New Delhi – 110033<br />
                  <span className="text-gray-500 text-sm italic">(Near Amaira Sweets)</span>
                </span>
              </div>
            </a>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="mt-12 bg-gray-800 rounded-2xl overflow-hidden h-[300px] md:h-[400px] shadow-inner border border-gray-700">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d218.7174606479735!2d77.19524446874858!3d28.705216675697326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfdf8913a9405%3A0x54bbcf28f22c06e4!2sNaveen%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1771003526084!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Naveen Dental Clinic - Q-7, Princess Road, Model Town 1st, New Delhi"
            className="grayscale hover:grayscale-0 transition-all duration-700"
          ></iframe>
        </div>

        <div className="border-t border-gray-100 mt-12 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Naveen Dental Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}