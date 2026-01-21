import React from 'react';

export const Hero: React.FC = () => {
    // Extracted hero background image
    const bgImage = "https://massageheights.zenoti.com/temp_data/tempassetstore/54274ccc-69dc-42b5-9cd8-b3b3569ccbfe/customassetupload/9d3532f2-a332-45da-8e1a-9dadf7d0f1cc.png";

    return (
        <div
            className="w-full bg-cover bg-center bg-no-repeat min-h-[300px] flex items-center"
            style={{ backgroundImage: `url('${bgImage}')` }}
        >
            <div className="container mx-auto px-4">
                <div className="bg-white bg-opacity-95 p-8 max-w-xl rounded-sm shadow-md">
                    {/* Note: In the screenshot analysis, there was text "Porter Ranch Is Now Open" */}
                    <h1 className="text-3xl md:text-4xl font-light text-secondary mb-4 leading-tight">
                        <span className="font-bold">Porter Ranch</span> Is Now Open!
                    </h1>
                    <p className="text-gray-600 mb-6 text-lg">
                        We’re open and ready to help you recharge, renew, and feel your best.
                    </p>
                    <div className="mt-2 text-sm text-primary font-bold uppercase tracking-wide cursor-pointer hover:underline">
                        Sign In to View Member Benefits &gt;
                    </div>
                </div>
            </div>
        </div>
    );
};
