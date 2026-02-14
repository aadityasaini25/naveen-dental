import React from 'react';

export default function AboutSection() {
    return (
        <section className="section-alt section-padding px-4 md:px-8 lg:px-12">
            <div className="max-w-6xl mx-auto">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-950 mb-8 font-heading">
                        About Naveen Dental Clinic
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-700 leading-relaxed max-w-4xl mx-auto font-light tracking-tight italic">
                        "A legacy of precision and care in every smile."
                    </p>
                    <div className="mt-8 text-lg md:text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto font-light">
                        <p>
                            Naveen Dental Clinic is a <strong>premier dental clinic</strong> specializing in <strong>Implantology and Advanced Dental Implant Solutions</strong>.
                        </p>
                        <p className="mt-6">
                            Led by <strong>Dr. Naveen Chauhan</strong> with <strong>18 years of experience</strong> in implant surgery, the clinic has successfully placed <strong>10,000+ dental implants</strong>. We are dedicated to providing absolutely painless procedures and long-lasting, lifetime teeth solutions.
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-12">
                    <div className="premium-card p-8 md:p-12">
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 font-heading">Key Specializations</h3>
                        <ul className="space-y-4">
                            {[
                                "Single Dental Implants",
                                "Multiple Implants & Bridges",
                                "Implant-Supported Dentures",
                                "All-on-X Implants",
                                "Painless Implant Surgery",
                                "Advanced Implant Technology"
                            ].map((item, index) => (
                                <li key={index} className="flex items-start gap-4 text-lg text-gray-600 font-light">
                                    <span className="text-brandTeal text-2xl">✓</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="premium-card p-8 md:p-12">
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 font-heading">Dr. Naveen Chauhan</h3>
                        <ul className="space-y-4">
                            {[
                                "Specialist in Implantology",
                                "18 Years Experience in Implant Surgery",
                                "10,000+ Successful Implants Placed",
                                "Expert in Painless Procedures"
                            ].map((item, index) => (
                                <li key={index} className="flex items-start gap-4 text-lg text-gray-600 font-light">
                                    <span className="text-xl flex-shrink-0">👨‍⚕️</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
