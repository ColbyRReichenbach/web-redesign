import React from 'react';
import { Header } from '@/components/organisms/Header';
import { Footer } from '@/components/organisms/Footer';

interface WebstoreLayoutProps {
    children: React.ReactNode;
    sidebar?: React.ReactNode;
}

export const WebstoreLayout: React.FC<WebstoreLayoutProps> = ({ children, sidebar }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            {/* Main Content Area */}
            <main className="flex-grow container mx-auto px-4 py-6">
                <div className="flex flex-col md:flex-row gap-6">

                    {/* Sidebar (Desktop) */}
                    {sidebar && (
                        <aside className="hidden md:block w-64 flex-shrink-0">
                            <div className="sticky top-20 bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
                                {sidebar}
                            </div>
                        </aside>
                    )}

                    {/* Main Feed */}
                    <div className="flex-grow">
                        {children}
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
};
