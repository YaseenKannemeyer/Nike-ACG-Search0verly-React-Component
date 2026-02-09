'use client';
// Marks this component as a Client Component (needed for useState, useEffect, events)

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// motion = animated elements
// AnimatePresence = allows exit animations when components unmount
import { X } from 'lucide-react';
// Close (X) icon

// Static list of popular ACG-related search terms
const POPULAR = [
    'Nike ACG',
    'Trail Shoes',
    'GORE-TEX',
    'Hiking Jacket',
    'ACG Pants',
    'Winter Gear',
    'All Conditions',
    'Outdoor Pack',
];

export default function SearchOverlay({ open, onClose, isLarge }) {
    // Stores current search input value
    const [query, setQuery] = useState('');

    // Stores recent search terms (loaded from localStorage)
    const [recent, setRecent] = useState([]);

    // Runs once when component mounts
    // Loads saved recent searches from localStorage
    useEffect(() => {
        const stored =
            JSON.parse(localStorage.getItem('recent-searches')) || [];
        setRecent(stored);
    }, []);

    // Saves a search term to state + localStorage
    const saveSearch = (term) => {
        if (!term.trim()) return; // Prevent empty searches

        // Put new term at the front, remove duplicates, limit to 5
        const updated = [
            term,
            ...recent.filter(r => r !== term),
        ].slice(0, 5);

        setRecent(updated);
        localStorage.setItem(
            'recent-searches',
            JSON.stringify(updated)
        );
    };

    // Handles submitting a search
    const handleSubmit = (term) => {
        saveSearch(term);
        console.log('Search:', term); // Placeholder for routing later
        onClose(); // Close overlay after search
    };

    // Removes a single recent search
    const removeRecent = (term) => {
        const updated = recent.filter(r => r !== term);
        setRecent(updated);
        localStorage.setItem(
            'recent-searches',
            JSON.stringify(updated)
        );
    };

    return (
        <AnimatePresence>
            {/* Only render overlay when "open" is true */}
            {open && (
                <motion.div
                    // Fade in / out animation for overlay
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 text-white flex items-start"
                    onClick={() => {
                        if (isLarge) onClose(); // Only allow backdrop click on desktop
                    }}
                >
                    <motion.div
                        initial={{ y: isLarge ? 0 : 40 }}
                        animate={{ y: 0 }}
                        exit={{ y: isLarge ? 0 : 40 }}
                        className={`mx-auto ${isLarge
                            ? 'w-full min-h-[50vh] max-h-[80vh] overflow-y-auto bg-[#FF7334]'
                            : 'w-full h-full bg-[#FF7334]'
                            } p-6`}
                        onClick={(e) => e.stopPropagation()} // Prevent clicks inside content from closing
                    >



                        {/* ================= HEADER ================= */}
                        <div className="flex items-center justify-between lg:-mt-5 mb-8 pb-4">
                            {isLarge && (
                                <span className="hidden md:block font-extrabold tracking-wide">
                                    <a href="/">
                                        <img
                                            src="/nike-acg-seeklogo.png"
                                            alt="Nike ACG Logo"
                                            className="w-24 h-auto"
                                        />
                                    </a>
                                </span>
                            )}

                            <input
                                type="text"
                                autoFocus
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSubmit(query)}
                                placeholder="Search ACG gear"
                                className={`bg-transparent border cursor-text border-white/60 rounded-full px-4 py-2 placeholder-white/70 focus:outline-none focus:border-white ${isLarge ? 'w-1/2' : 'w-[80%] mx-auto'}`}
                            />

                            <button
                                onClick={onClose}
                                className="hover:text-gray-200 transition font-semibold"
                            >
                                Cancel
                            </button>
                        </div>

                        <div className="lg:max-w-2xl lg:mx-auto lg:px-8">
                            {/* ============== POPULAR SEARCHES ============== */}
                            <section className="mb-8">
                                <h4 className="mb-4 font-semibold uppercase tracking-wide text-sm">
                                    Popular Searches
                                </h4>

                                <div className="flex flex-wrap  gap-3">
                                    {POPULAR.map(item => (
                                        <button
                                            key={item}
                                            onClick={() => handleSubmit(item)}
                                            className="rounded-full border border-white/60 px-4 py-2 text-sm hover:text-gray-200 hover:border-gray-200 transition"
                                        >
                                            {item}
                                        </button>
                                    ))}
                                </div>
                            </section>

                            {/* ============== RECENT SEARCHES ============== */}
                            <section>
                                <h4 className="mb-4 font-semibold uppercase tracking-wide text-sm">
                                    Recent Searches
                                </h4>

                                {/* Empty state */}
                                {recent.length === 0 && (
                                    <p className="text-sm text-gray-200 text-left">
                                        No recent searches
                                    </p>
                                )}

                                <ul className="space-y-3">
                                    {recent.map(item => (
                                        <li
                                            key={item}
                                            className="flex justify-between items-center  pb-2"
                                        >
                                            {/* Click to re-search */}
                                            <button
                                                onClick={() => handleSubmit(item)}
                                                className="text-left hover:text-gray-200 transition"
                                            >
                                                {item}
                                            </button>

                                            {/* Remove recent search */}
                                            <button
                                                onClick={() => removeRecent(item)}
                                                className="text-gray-200 hover:text-white transition"
                                            >
                                                <X className="w-5 h-5" />
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        </div>

                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
