import React from 'react';
import Link from 'next/link';

export const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#1C1C1E] text-white pt-20 pb-10 border-t border-white/5">
            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col items-center mb-16">
                    {/* Minimal Logo Treatment */}
                    <div className="mb-10 opacity-90">
                        <img
                            src="https://massageheights.zenoti.com/temp_data/tempassetstore/54274ccc-69dc-42b5-9cd8-b3b3569ccbfe/customassetupload/7bf82997-3217-43ab-a9c8-c5e8c8513bef.png" // Consider a monochrome version if available
                            alt="Massage Heights"
                            className="h-12 w-auto brightness-0 invert opacity-80"
                        />
                    </div>

                    {/* Unified Navigation Links - Centered & Clean */}
                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-12 mb-10">
                        <Link href="/locations" className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 hover:text-[#BFA078] transition-colors duration-300">
                            Locations
                        </Link>
                        <Link href="/services" className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 hover:text-[#BFA078] transition-colors duration-300">
                            Services
                        </Link>
                        <Link href="/memberships" className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 hover:text-[#BFA078] transition-colors duration-300">
                            Membership
                        </Link>
                        <Link href="/gift-cards" className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 hover:text-[#BFA078] transition-colors duration-300">
                            Gift Cards
                        </Link>
                        <a href="https://www.heightswellnessretreatfranchise.com/" target="_blank" rel="noopener noreferrer" className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 hover:text-[#BFA078] transition-colors duration-300">
                            Franchise
                        </a>
                        <Link href="#" className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 hover:text-[#BFA078] transition-colors duration-300">
                            Careers
                        </Link>
                    </div>

                    {/* Socials - Centered & Larger */}
                    <div className="flex items-center gap-8">
                        <SocialLink href="https://www.facebook.com/MassageHeights" icon="https://cdn-icons-png.flaticon.com/512/20/20673.png" alt="Facebook" size="w-6 h-6" />
                        <SocialLink href="https://twitter.com/massageheights" icon="https://cdn-icons-png.flaticon.com/512/733/733635.png" alt="Twitter" size="w-6 h-6" />
                        <SocialLink href="https://www.instagram.com/massageheights/" icon="https://cdn-icons-png.flaticon.com/512/1384/1384031.png" alt="Instagram" size="w-6 h-6" />
                        <SocialLink href="https://www.linkedin.com/company/massage-heights/" icon="https://cdn-icons-png.flaticon.com/512/3536/3536569.png" alt="LinkedIn" size="w-6 h-6" />
                    </div>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-white/5 mb-10" />

                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    {/* App Store Buttons */}
                    <div className="flex items-center gap-4">
                        <a href="https://itunes.apple.com/app/apple-store/id1276926175?mt=8" target="_blank" rel="noopener noreferrer" className="opacity-80 hover:opacity-100 transition-opacity">
                            <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" className="h-8" />
                        </a>
                        <a href="https://play.google.com/store/apps/details?id=com.zenoti.massageheights&hl=en_US" target="_blank" rel="noopener noreferrer" className="opacity-80 hover:opacity-100 transition-opacity">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" className="h-8" />
                        </a>
                    </div>

                    {/* Legal & Copyright */}
                    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-[10px] text-white/30 uppercase tracking-wider">
                        <div className="flex gap-4">
                            <Link href="#" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
                            <Link href="#" className="hover:text-white/60 transition-colors">Accessibility</Link>
                        </div>
                        <p>&copy; {currentYear} Massage Heights Franchising, LLC</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const SocialLink = ({ href, icon, alt, size = "w-4 h-4" }: { href: string; icon: string; alt: string; size?: string }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="opacity-40 hover:opacity-100 transition-opacity duration-300">
        <img src={icon} alt={alt} className={`${size} invert`} />
    </a>
);
