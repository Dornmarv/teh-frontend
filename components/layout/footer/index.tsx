import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-neutral-900 text-neutral-400 py-16">
            <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-2">
                    <img
                        src="https://res.cloudinary.com/dc4pva5hw/image/upload/v1762078995/the-elizabeth-home-logo_tdp5ak.svg"
                        alt="The Elizabeth Home"
                        className="h-10 w-auto"
                    />
                    <p className="mb-6 mt-2 max-w-sm">
                        Improving quality of lives through innovative solutions. We are dedicated to redefining the aging experience in Africa with love and excellence.
                    </p>
                    <div className="flex items-start gap-3 mb-4">
                        <MapPin className="shrink-0 text-primary-500" size={20} />
                        <span>No 1, Apapa Lane, Dolphin Estate <br />Ikoyi, Lagos State, Nigeria</span>
                    </div>
                </div>

                <div>
                    <h3 className="text-white font-bold mb-6">Services</h3>
                    <ul className="space-y-3">
                        <li><a href="#" className="hover:text-primary-500 transition-colors">Personal Care</a></li>
                        <li><a href="#" className="hover:text-primary-500 transition-colors">Physiotherapy</a></li>
                        <li><a href="#" className="hover:text-primary-500 transition-colors">Caregiver Support</a></li>
                        <li><a href="#" className="hover:text-primary-500 transition-colors">Consulting</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-bold mb-6">Newsletter</h3>
                    <p className="text-sm mb-4">Get aging tips and community news.</p>
                    <form className="flex flex-col gap-3">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="bg-neutral-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        <button className="bg-primary-500 text-white px-4 py-3 rounded-lg font-medium hover:bg-primary-600 transition-colors">
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-16 pt-8 border-t border-neutral-800 text-sm text-center">
                © {new Date().getFullYear()} The Elizabeth Home. All rights reserved.
            </div>
        </footer>
    );
}