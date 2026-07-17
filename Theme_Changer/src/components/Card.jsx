import React from 'react'

function Card() {
    return (
        <div className="w-full max-w-sm bg-yellow-500 border-none shadow-xl rounded-xl overflow-hidden transition-transform transform hover:scale-105 dark:bg-gray-800">
            {/* Image */}
            <a href="/" className="block">
                <img
                    className="w-full h-64 object-contain p-6"
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzkWVXTIAqNYye6UknCtNtB88kobUserMWUxfE4D9rYg&s=10"
                    alt="product_image1"
                />
            </a>

            {/* Content */}
            <div className="px-6 pb-6">
                {/* Title + Artist */}
                <a href="/">
                    <div className="flex justify-center items-center gap-2 tracking-tight text-gray-900 dark:text-white">
                        <h5 className="text-xl font-bold">BIPOLAR</h5>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-400">
                            (by Navaan Sandhu)
                        </span>
                    </div>
                </a>

                {/* Rating */}
                <div className="flex items-center justify-center mt-3 mb-5">
                    {[...Array(5)].map((_, i) => (
                        <svg
                            key={i}
                            className="w-5 h-5 text-yellow-300 mr-1"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 22 20"
                        >
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                        </svg>
                    ))}
                    <span className="ml-3 bg-teal-100 text-teal-800 text-xs font-semibold px-2.5 py-0.5 rounded dark:bg-teal-600 dark:text-teal-100">
                        5.0
                    </span>
                </div>

                {/* Stats + Button */}
                <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                        16M+ Plays
                    </span>
                    <a
                        href="/"
                        className="inline-block text-white bg-green-600 hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 transition-colors duration-200 dark:bg-green-700 dark:hover:bg-green-800 dark:focus:ring-green-900"
                    >
                        Play on Spotify
                    </a>
                </div>
            </div>
        </div>
    )
}

export default Card
