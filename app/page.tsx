import Hero from "@/components/hero";
import Services from "@/components/services";
import Founder from "@/components/founder";
import Testimonials from "@/components/testimonials";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Trust Indicators / Stats Section 
          This bridges the Hero and Services to establish immediate credibility.
      */}
      <section className="bg-primary-900 text-white py-12 -mt-1 relative z-20">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-primary-700/50">
          <div>
            <div className="text-3xl md:text-4xl font-serif font-bold text-accent-500 mb-1">10+</div>
            <div className="text-primary-100 text-sm md:text-base">Years Experience</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-serif font-bold text-accent-500 mb-1">500+</div>
            <div className="text-primary-100 text-sm md:text-base">Families Served</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-serif font-bold text-accent-500 mb-1">100%</div>
            <div className="text-primary-100 text-sm md:text-base">Licensed Pros</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-serif font-bold text-accent-500 mb-1">24/7</div>
            <div className="text-primary-100 text-sm md:text-base">Support Available</div>
          </div>
        </div>
      </section>

      <Services />

      <Founder />

      <Testimonials />

      {/* "Why Choose Us" / Final CTA Section */}
      <section className="py-24 bg-neutral-50 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 border border-neutral-100">

            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-900 mb-6">
                Ready to give your loved ones the care they deserve?
              </h2>
              <p className="text-lg text-neutral-600 mb-8">
                We understand that every family is unique. Schedule a free consultation with our care specialists to discuss a personalized plan that fits your needs.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  "Comprehensive assessment of needs",
                  "Personalized care roadmap",
                  "Transparent pricing models",
                  "Access to our network of specialists"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-neutral-700">
                    <CheckCircle2 className="text-primary-500 shrink-0" size={20} />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-full font-medium transition-all shadow-lg shadow-primary-500/20 flex justify-center items-center gap-2"
                >
                  Book Free Consultation <ArrowRight size={20} />
                </Link>
                <Link
                  href="tel:+2348000000000"
                  className="bg-white border border-neutral-200 hover:bg-neutral-50 text-neutral-800 px-8 py-4 rounded-full font-medium transition-colors text-center"
                >
                  Call Us Now
                </Link>
              </div>
            </div>

            <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-accent-500 rounded-2xl rotate-3 opacity-20 transform translate-x-4 translate-y-4"></div>
              {/* Replace with a high-quality image of a happy senior/family */}
              <img
                src="https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?q=80&w=2000&auto=format&fit=crop"
                alt="Happy senior woman smiling"
                className="relative rounded-2xl shadow-lg w-full h-auto object-cover"
              />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}