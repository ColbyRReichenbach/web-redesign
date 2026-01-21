'use client';

import React from 'react';
import { WebstoreLayout } from '@/components/templates/WebstoreLayout';
import { MOCK_PACKAGES } from '@/lib/mockData';
import { Button } from '@/components/atoms/Button';

export default function PackagesPage() {
    return (
        <WebstoreLayout>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-secondary">Series Packages</h2>
                </div>
                <div className="flex flex-col">
                    {MOCK_PACKAGES.map((pkg) => (
                        <div key={pkg.Id} className="p-6 border-b border-gray-200 last:border-b-0 flex flex-col md:flex-row justify-between items-center md:items-start space-y-4 md:space-y-0 hover:bg-gray-50 transition-colors">
                            <div className="flex-grow">
                                <h3 className="text-lg font-bold text-gray-800 mb-1">{pkg.Name}</h3>
                            </div>
                            <div className="flex flex-col items-center md:items-end min-w-[150px]">
                                <span className="text-xl font-bold text-secondary mb-3">${pkg.Price.toFixed(2)}</span>
                                <Button>Select</Button>
                            </div>
                        </div>
                    ))}
                    {MOCK_PACKAGES.length === 0 && (
                        <div className="p-8 text-center text-gray-500">No packages available at this time.</div>
                    )}
                </div>
            </div>
        </WebstoreLayout>
    );
}
