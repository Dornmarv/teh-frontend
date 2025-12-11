import { HeartHandshake, Home, Stethoscope, Users, Building, GraduationCap } from "lucide-react";

const services = [
    {
        title: "Personal Care Plans",
        desc: "Customized plans to help older adults stay healthy, active, and supported while honoring their independence.",
        icon: <HeartHandshake className="w-8 h-8 text-primary-500" />,
    },
    {
        title: "Domiciliary Physiotherapy",
        desc: "Expert home-based physiotherapy to improve mobility, strength, and recovery in the comfort of home.",
        icon: <Stethoscope className="w-8 h-8 text-primary-500" />,
    },
    {
        title: "Caregiver Support",
        desc: "Education and emotional support for family members and caregivers navigating the complexities of aging.",
        icon: <GraduationCap className="w-8 h-8 text-primary-500" />,
    },
    {
        title: "Aging Services Consulting",
        desc: "Professional advisory for organizations and families looking to implement best practices in senior care.",
        icon: <Building className="w-8 h-8 text-primary-500" />,
    },
    {
        title: "Community Programs",
        desc: "Engaging social programs designed to combat isolation and foster connection among seniors.",
        icon: <Users className="w-8 h-8 text-primary-500" />,
    },
    {
        title: "Senior Residential Facilities",
        desc: "Future-ready housing solutions designed specifically for the safety and comfort of the elderly.",
        icon: <Home className="w-8 h-8 text-primary-500" />,
    },
];

export default function Services() {
    return (
        <section id="services" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-900 mb-4">Comprehensive Aging Services</h2>
                    <p className="text-neutral-600">
                        Rooted in love and innovation, our licensed professionals bring expertise to every aspect of care.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, idx) => (
                        <div key={idx} className="p-8 rounded-2xl bg-neutral-50 border border-neutral-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                            <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:bg-primary-50 transition-colors">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-neutral-800 mb-3">{service.title}</h3>
                            <p className="text-neutral-600 mb-6">{service.desc}</p>
                            <a href="#" className="text-primary-600 font-semibold text-sm hover:underline">Learn More &rarr;</a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}