import React from 'react'; // Import React for the component
import { Link } from 'react-router-dom'; // Import Link for navigation back home
import { AlertCircle, Home } from 'lucide-react'; // Import icons

// Default export for the NotFound page component
export default function NotFound() {
  // Return the JSX representing the 404 UI
  return (
    // Full height flex container centering the content
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 animate-in fade-in zoom-in-95 duration-500">
      {/* Decorative icon background */}
      <div className="bg-red-500/10 p-4 rounded-full mb-6">
        {/* Warning Icon */}
        <AlertCircle className="w-16 h-16 text-red-400" />
      </div>
      
      {/* 404 Heading */}
      <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-2 tracking-tighter">404</h1>
      {/* Title */}
      <h2 className="text-2xl font-semibold text-gray-600 dark:text-gray-300 dark:text-gray-300 mb-6 text-center">Page Not Found</h2>
      
      {/* Description text */}
      <p className="text-gray-500 dark:text-gray-400 dark:text-gray-400 max-w-md text-center mb-8 text-lg">
        Oops! The page you are looking for doesn't exist or has been moved.
      </p>
      
      {/* Link acting as a button to return home */}
      <Link 
        to="/"
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-medium transition-all hover:scale-105 shadow-lg shadow-blue-500/25"
      >
        {/* Home icon inside the button */}
        <Home className="w-5 h-5" />
        {/* Button text */}
        Back to Dashboard
      </Link>
    </div>
  );
}
