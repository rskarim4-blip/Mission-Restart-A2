import React from 'react';
import { FaTwitter, FaLinkedin, FaFacebook, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-[#0a0a0a] text-gray-400 py-12 px-6 font-sans">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">

                {/* CS - TICKET SYSTEM */}
                <div className="lg:col-span-1">
                    <h2 className="text-white font-bold mb-4 uppercase tracking-wider">CS - Ticket System</h2>
                    <p className="text-sm leading-relaxed">
                        This CS Ticket System is a software tool used to centralize, manage,
                        and track customer inquiries from various channels into a single dashboard.
                    </p>
                </div>

                {/* COMPANY */}
                <div>
                    <h2 className="text-white font-bold mb-4 uppercase tracking-wider">Company</h2>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Our Mission</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Contact Sales</a></li>
                    </ul>
                </div>

                {/* SERVICES */}
                <div>
                    <h2 className="text-white font-bold mb-4 uppercase tracking-wider">Services</h2>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">Products and Services</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Customer Stories</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Download Apps</a></li>
                    </ul>
                </div>

                {/* INFORMATION */}
                <div>
                    <h2 className="text-white font-bold mb-4 uppercase tracking-wider">Information</h2>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Terms and Conditions</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Join Us</a></li>
                    </ul>
                </div>

                {/* SOCIAL LINKS */}
                <div>
                    <h2 className="text-white font-bold mb-4 uppercase tracking-wider">Social Links</h2>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-2">
                            <FaTwitter className="text-white" /> @ CS - Ticket System
                        </li>
                        <li className="flex items-center gap-2">
                            <FaLinkedin className="text-white" /> @ CS - Ticket System
                        </li>
                        <li className="flex items-center gap-2">
                            <FaFacebook className="text-white" /> @ CS - Ticket System
                        </li>
                        <li className="flex items-center gap-2 underline">
                            <FaEnvelope className="text-white" /> support@cst.com
                        </li>
                    </ul>
                </div>
            </div>

            {/* Copyright Section */}
            <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm">
                <p>© 2026 CS — Ticket System. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;