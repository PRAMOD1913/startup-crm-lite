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
      <div className="flex min-h-screen bg-slate-900 text-slate-200 selection:bg-blue-500/30">
        {/* Render the Sidebar on the left side of the application across all routes */}
        <Sidebar />
        
        {/* 
          Main content area wrapper.
          Added pl-64 to offset the main content by the width of the fixed sidebar (w-64).
          Flex-1 makes it take up the remaining space.
        */}
        <main className="flex-1 w-full pl-64 pt-6 px-8 pb-8 transition-all duration-300">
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
