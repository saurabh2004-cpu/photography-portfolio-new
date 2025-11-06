import { useState } from 'react';

export default function Services() {
    const [activeCategory, setActiveCategory] = useState(null);

    const categories = [
        { id: 1, name: 'Adventure', row: 1 },
        { id: 2, name: 'Wild', row: 1 },
        { id: 3, name: 'Outdoor', row: 1 },
        { id: 4, name: 'Extreme', row: 1 },
        { id: 5, name: 'Waterfall', row: 2 },
        { id: 6, name: 'Beard', row: 2 },
        { id: 7, name: 'Muscle', row: 2 }
    ];

    return (
        <div className="min-h-full z-10 bg-white flex items-center justify-center p-4 sm:p-6 md:p-8">
            <div className="w-full">
                {/* Header */}
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-sm sm:text-base md:text-lg tracking-widest text-gray-600 font-medium mb-4">
                        WHAT YOU'LL FIND HERE
                    </h2>
                </div>

                {/* Categories Grid */}
                <div className="space-y-6 md:space-y-10">
                    {/* First Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                        {categories.filter(cat => cat.row === 1).map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`
                  group relative overflow-hidden
                  rounded-lg shadow-md
                  px-6 py-8 md:px-8 md:py-12
                  transition-all duration-300 ease-out
                  hover:shadow-xl hover:scale-105 hover:-translate-y-1
                  ${activeCategory === category.id ? 'ring-4 ring-gray-400 scale-105' : ''}
                `}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <h3 className="relative text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                                    {category.name}
                                </h3>
                            </button>
                        ))}
                    </div>

                    {/* Second Row - Centered */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
                        {categories.filter(cat => cat.row === 2).map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`
                  group relative overflow-hidden
                  bg-white rounded-lg shadow-md
                  px-6 py-8 md:px-8 md:py-12
                  transition-all duration-300 ease-out
                  hover:shadow-xl hover:scale-105 hover:-translate-y-1
                  ${activeCategory === category.id ? 'ring-4 ring-gray-400 scale-105' : ''}
                `}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <h3 className="relative text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                                    {category.name}
                                </h3>
                            </button>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}