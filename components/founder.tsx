export default function Founder() {
    return (
        <section className="py-20 bg-primary-900 text-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-1/3">
                        {/* Replace with actual Deborah Dada image */}
                        <img
                            src="https://res.cloudinary.com/dc4pva5hw/image/upload/v1762078994/the-elizabeth-home-founder-image_usztcs.jpg"
                            alt="Deborah Dada, PT"
                            className="rounded-2xl shadow-2xl border-4 border-primary-700 w-full object-cover aspect-[3/4]"
                        />
                    </div>
                    <div className="lg:w-2/3">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Meet Our Founder</h2>
                        <h3 className="text-xl text-primary-200 mb-6">Deborah Dada, PT</h3>
                        <div className="space-y-4 text-primary-50 text-lg leading-relaxed">
                            <p>
                                Deborah is a licensed physiotherapist with a profound vision to address the gaps in senior care management in Nigeria.
                            </p>
                            <p>
                                Founded on the principles of compassion and excellence, The Elizabeth Home blends global insights with local expertise. Deborah works tirelessly to create innovative solutions—beginning with domiciliary physiotherapy and working toward building world-class senior residential communities.
                            </p>
                            <blockquote className="border-l-4 border-accent-500 pl-6 italic text-2xl font-serif my-8 text-white">
                                "Our work is guided by a deep commitment to creating a culture where aging is embraced with dignity and purpose."
                            </blockquote>
                        </div>
                        <a href="https://linkedin.com" target="_blank" className="inline-block mt-4 text-accent-500 hover:text-accent-100 font-medium">
                            Connect on LinkedIn &rarr;
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}