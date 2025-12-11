import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-50/50 -z-10 rounded-bl-[100px]" />

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
                <div className="max-w-2xl">
                    <span className="inline-block py-1 px-3 rounded-full bg-accent-100 text-accent-500 text-sm font-semibold tracking-wide mb-6">
                        AGING ON PURPOSE
                    </span>
                    <h1 className="text-5xl lg:text-6xl font-serif font-bold text-primary-900 leading-tight mb-6">
                        Dignity, Care, and <br />
                        <span className="text-primary-500">Peace of Mind.</span>
                    </h1>
                    <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                        We are redefining the experience of aging in Africa. From personalized home care to physiotherapy, we provide expert solutions for older adults to age with grace.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link href="#services" className="bg-primary-900 text-white px-8 py-4 rounded-full font-medium hover:bg-primary-700 transition-colors flex justify-center items-center gap-2">
                            Explore Our Services <ArrowRight size={20} />
                        </Link>
                        <Link href="/contact" className="border-2 border-primary-900 text-primary-900 px-8 py-4 rounded-full font-medium hover:bg-primary-50 transition-colors text-center">
                            Speak to a Consultant
                        </Link>
                    </div>
                </div>

                <div className="relative">
                    <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                        {/* Replace with actual image from assets */}
                        <img
                            src="https://res.cloudinary.com/dc4pva5hw/image/upload/v1762078994/the-elizabeth-home-feature-image_qxyzcx.png"
                            alt="Caregiver holding hands with senior"
                            className="w-full h-[500px] object-cover"
                        />
                    </div>
                    {/* Decorative element */}
                    <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-accent-500 rounded-full z-0 opacity-20" />
                </div>
            </div>
        </section>
    );
}