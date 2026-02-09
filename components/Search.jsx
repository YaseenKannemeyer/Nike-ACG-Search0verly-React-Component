'use client';

import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import SearchOverlay from './SearchOverlay';

export default function AnimatedSearch() {
    const [isLarge, setIsLarge] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsLarge(window.innerWidth >= 1024);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="flex items-center">
            {/* Small screen button */}
            {!isLarge && (
                <button
                    onClick={() => setOpen(true)}
                    className="rounded-full p-1 hover:bg-gray-200 transition-colors duration-200 cursor-pointer"
                >
                    <Search />
                </button>
            )}

            {/* Large screen button */}
            {isLarge && (
                <button
                    onClick={() => setOpen(true)}
                    className="group flex items-center relative h-8 w-40 rounded-full bg-gray-300 hover:bg-gray-300 transition-colors duration-200 focus:outline-none"
                >
                    {/* Search Icon */}
                    <div
                        className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-300 group-hover:bg-gray-400 transition-colors duration-200 cursor-pointer"
                    >
                        <Search className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors duration-200" />
                    </div>

                    {/* Search Text */}
                    <span
                        className="ml-2 text-gray-500 group-hover:text-gray-700 transition-colors duration-200 cursor-text"
                    >
                        Search
                    </span>
                </button>

            )}

            <SearchOverlay
                open={open}
                onClose={() => setOpen(false)}
                isLarge={isLarge}
            />
        </div>
    );
}
