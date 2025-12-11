"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Services", href: "#services" },
        { name: "Testimonials", href: "#testimonials" },
        { name: "Blog", href: "/blog" },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="text-2xl font-serif font-bold text-primary-900 tracking-tight">
                    The Elizabeth Home<span className="text-accent-500">.</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link key={link.name} href={link.href} className="text-neutral-800 hover:text-primary-500 font-medium transition-colors">
                            {link.name}
                        </Link>
                    ))}
                    <Link href="/contact" className="bg-primary-500 hover:bg-primary-700 text-white px-6 py-2.5 rounded-full font-medium transition-all flex items-center gap-2">
                        <Phone size={18} />
                        Contact Us
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-neutral-800" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white border-b shadow-lg p-6 flex flex-col space-y-4">
                    {navLinks.map((link) => (
                        <Link key={link.name} href={link.href} className="text-lg font-medium text-neutral-800" onClick={() => setIsOpen(false)}>
                            {link.name}
                        </Link>
                    ))}
                    <Link href="/contact" className="w-full bg-primary-500 text-white text-center py-3 rounded-lg font-medium">
                        Contact Us
                    </Link>
                </div>
            )}
        </nav>
    );
}