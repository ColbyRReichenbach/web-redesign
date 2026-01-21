import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between">

                    {/* Column 1: Links */}
                    <div className="w-full md:w-1/4 mb-8 md:mb-0">
                        <nav className="flex flex-col space-y-4">
                            <Link href="/locations" className="text-secondary font-bold text-sm tracking-wide hover:text-primary">LOCATIONS</Link>
                            <Link href="#" className="text-secondary font-bold text-sm tracking-wide hover:text-primary">CAREERS</Link>
                            <Link href="/memberships" className="text-secondary font-bold text-sm tracking-wide hover:text-primary">MEMBERSHIP</Link>
                            <Link href="/packages" className="text-secondary font-bold text-sm tracking-wide hover:text-primary">FRANCHISE</Link>
                            <Link href="/gift-cards" className="text-secondary font-bold text-sm tracking-wide hover:text-primary">GIFT CARDS</Link>
                        </nav>
                        <div className="mt-8 text-xs text-gray-500 max-w-xs leading-relaxed">
                            If your membership is within its initial term, please contact the Retreat where you purchased your membership for further assistance.
                        </div>
                    </div>

                    {/* Column 2: Logo & Social */}
                    <div className="w-full md:w-1/4 flex flex-col items-center mb-8 md:mb-0">
                        {/* Footer Logo */}
                        <div className="mb-6">
                            <img
                                src="https://massageheights.zenoti.com/temp_data/tempassetstore/54274ccc-69dc-42b5-9cd8-b3b3569ccbfe/customassetupload/7bf82997-3217-43ab-a9c8-c5e8c8513bef.png"
                                alt="Massage Heights"
                                className="h-16 w-auto" // Adjusted height based on visual estimation
                            />
                        </div>

                        {/* CTA Button */}
                        <button className="bg-primary hover:bg-opacity-90 text-white font-bold py-3 px-8 rounded uppercase tracking-wider text-sm mb-8 transition-colors">
                            Find Your Local Retreat
                        </button>

                        {/* Social Icons */}
                        <div className="flex space-x-6">
                            <a href="https://www.facebook.com/MassageHeights" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary">
                                <img src="https://cdn-icons-png.flaticon.com/512/20/20673.png" alt="Facebook" className="h-5 w-5 opacity-80" /> {/* Using generic icons for now via CDN or similar if we strictly need extracted ones I can mock with SVGs or find CDN links */}
                            </a>
                            <a href="https://twitter.com/massageheights" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary">
                                <img src="https://cdn-icons-png.flaticon.com/512/733/733635.png" alt="Twitter" className="h-5 w-5 opacity-80" />
                            </a>
                            <a href="https://www.instagram.com/massageheights/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary">
                                <img src="https://cdn-icons-png.flaticon.com/512/1384/1384031.png" alt="Instagram" className="h-5 w-5 opacity-80" />
                            </a>
                            <a href="https://www.linkedin.com/company/massage-heights/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary">
                                <img src="https://cdn-icons-png.flaticon.com/512/3536/3536569.png" alt="LinkedIn" className="h-5 w-5 opacity-80" />
                            </a>
                        </div>
                    </div>

                    {/* Column 3: App Store */}
                    <div className="w-full md:w-1/4 flex flex-col items-end">
                        <div className="font-bold text-secondary mb-4">Download our App</div>
                        <div className="flex flex-col space-y-3">
                            <a href="https://itunes.apple.com/app/apple-store/id1276926175?mt=8">
                                <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" className="h-10" />
                            </a>
                            <a href="https://play.google.com/store/apps/details?id=com.zenoti.massageheights&hl=en_US">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" className="h-10" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Legal / Copyright */}
                <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <div className="flex space-x-4 mb-4 md:mb-0">
                        <Link href="#" className="hover:text-primary">Privacy Policy</Link>
                        <span>|</span>
                        <Link href="#" className="hover:text-primary">Site Map</Link>
                        <span>|</span>
                        <Link href="#" className="hover:text-primary">Accessibility Statement</Link>
                    </div>
                    <div>
                        &copy; {new Date().getFullYear()} Massage Heights Franchising, LLC. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
};
