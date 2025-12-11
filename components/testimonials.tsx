export default function Testimonials() {
    return (
        <section id="testimonials" className="py-20 bg-primary-50">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-primary-900 mb-16">Real Stories, Real Results</h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm">
                        <div className="flex gap-1 mb-4">
                            {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-accent-500">★</span>)}
                        </div>
                        <p className="text-neutral-600 mb-6 italic">"The Physiotherapists are some of the best I have seen. They are very timely, professional, and handle mama with care."</p>
                        <div className="font-bold text-primary-900">— Mama B. (93)</div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm">
                        <div className="flex gap-1 mb-4">
                            {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-accent-500">★</span>)}
                        </div>
                        <p className="text-neutral-600 mb-6 italic">"Before they started, my husband couldn't use his right hand. Since starting physiotherapy with TEH, he can eat, bath, and dress himself."</p>
                        <div className="font-bold text-primary-900">— Mr A. (65)</div>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm">
                        <div className="flex gap-1 mb-4">
                            {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-accent-500">★</span>)}
                        </div>
                        <p className="text-neutral-600 mb-6 italic">"My therapist actually listened and took time to understand my condition. The service is professional and patient-centered."</p>
                        <div className="font-bold text-primary-900">— Mrs N. (69)</div>
                    </div>
                </div>
            </div>
        </section>
    );
}