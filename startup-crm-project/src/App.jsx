import React from 'react'; // Import React for the main component
import { BrowserRouter } from 'react-router-dom'; // Import BrowserRouter to enable client-side routing
import Sidebar from './components/Sidebar'; // Import the newly created Sidebar component
import AppRoutes from './routes'; // Import the consolidated routes component from the routes folder

// Define the root App component
function App() {
  // Return the JSX that structure the entire application
  return (
    // Wrap the entire application in BrowserRouter to provide routing context
    <BrowserRouter>
      {/* 
        Main layout container with full min-height of the screen.
        Using a dark slate background typical for modern dark-mode interfaces.
        Using flex layout to align Sidebar and Main Content side by side.
      */}
      <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-200 selection:bg-blue-500/30 transition-colors duration-300">
        {/* Render the Sidebar on the left side of the application across all routes */}
        <Sidebar />
        
        {/* 
          Main content area wrapper.
          Responsive padding:
          - Mobile: pt-20 (for top header), pb-20 (for bottom nav), px-4
          - Tablet: pl-20 (for mini sidebar), pt-6, pb-8, px-6
          - Desktop: pl-64 (for full sidebar), px-8
        */}
        <main className="flex-1 w-full pt-20 pb-20 px-4 md:pl-20 md:pt-6 md:pb-8 md:px-6 lg:pl-64 lg:px-8 transition-all duration-300">
          <div className="max-w-6xl mx-auto">
            {/* Render the matched route component based on the current URL */}
            <AppRoutes />
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

// Export the App component as default
export default App;
