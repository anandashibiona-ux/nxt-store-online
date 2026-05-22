import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
// Imports the necessary components from React Router to enable navigation between different pages without reloading the browser.

import { ShopProvider } from './context/ShopContext';
// Imports the global Context provider so the entire app can access the cart, user data, and favorites.

import Navbar from './components/navbar/Navbar';
import Home from './pages/home/Home';
import Collections from './pages/collection/Collections';
import Contact from './pages/contact/Contact';
import SmartWatches from './pages/smart-watches/SmartWatches';
import Favorites from './pages/favorites/Favorites';
import Cart from './pages/cart/Cart';
import Brands from './pages/brands/Brands';
import Checkout from './pages/checkout/Checkout';
import Profile from './pages/profile/Profile';
import Footer from './components/footer/Footer';
import Privacy from './pages/legal/Privacy';
import Terms from './pages/legal/Terms';
import LegalNotice from './pages/legal/LegalNotice';
import NotFound from './pages/not-found/NotFound';
// Imports all the individual page and UI components that make up the NXT Boutique application, including the NotFound page.

import './App.css';
// Imports the global CSS variables and reset styles applied across the whole application.

const AppContent = () => {
  const location = useLocation();
  // Hook: Grabs the current URL path the user is visiting in their browser (for example, '/cart' or '/').

  const hideFooterPaths = [
    '/collections',
    '/favorites',
    '/smart-watches',
    '/cart',
    '/checkout',
    '/profile',
  ];
  // Data/Logic: An array storing specific URL paths where the footer should be hidden to keep the user interface clean and focused for task-driven screens.

  const showFooter = !hideFooterPaths.includes(location.pathname);
  // Logic: Checks if the current URL path exists inside the 'hideFooterPaths' array. If it DOES NOT exist in the array, showFooter becomes true.

  return (
    <div className="app-container">
      <Navbar />
      {/* Component: Renders the global navigation bar at the top of every page. */}

      <Routes>
        {/* Routing/Redirects: The Routes component looks at the current URL and decides which specific Route to render below. */}
        
        <Route path="/" element={<Home />} />
        {/* Redirect Router: Loads the 3D Home component when the URL is exactly at the root '/' */}
        
        <Route path="/collections" element={<Collections />} />
        {/* Redirect Router: Loads the classic timepieces Collections component when the URL is '/collections' */}
        
        <Route path="/contact" element={<Contact />} />
        {/* Redirect Router: Loads the Contact and FAQ component when the URL is '/contact' */}
        
        <Route path="/smart-watches" element={<SmartWatches />} />
        {/* Redirect Router: Loads the SmartWatches catalog component when the URL is '/smart-watches' */}
        
        <Route path="/favorites" element={<Favorites />} />
        {/* Redirect Router: Loads the Favorites wishlist component when the URL is '/favorites' */}
        
        <Route path="/cart" element={<Cart />} />
        {/* Redirect Router: Loads the Shopping Cart component when the URL is '/cart' */}
        
        <Route path="/brands" element={<Brands />} />
        {/* Redirect Router: Loads the Partner Brands heritage component when the URL is '/brands' */}
        
        <Route path="/checkout" element={<Checkout />} />
        {/* Redirect Router: Loads the dedicated secure Checkout component when the URL is '/checkout' */}
        
        <Route path="/profile" element={<Profile />} />
        {/* Redirect Router: Loads the User Dashboard and login portal when the URL is '/profile' */}
        
        <Route path="/privacy" element={<Privacy />} />
        {/* Redirect Router: Loads the Privacy policy legal component when the URL is '/privacy' */}
        
        <Route path="/terms" element={<Terms />} />
        {/* Redirect Router: Loads the Terms of Service legal component when the URL is '/terms' */}
        
        <Route path="/legal" element={<LegalNotice />} />
        {/* Redirect Router: Loads the Legal Notice corporate component when the URL is '/legal' */}

        <Route path="*" element={<NotFound />} />
        {/* Catch-All Route: The asterisk (*) tells React Router to catch ANY URL that wasn't defined in the list above and display the 404 NotFound page instead. */}
      </Routes>

      {showFooter && <Footer />}
      {/* Conditional Render: Only mounts and displays the global Footer component if 'showFooter' evaluated to true based on the URL path logic above. */}
    </div>
  );
};

function App() {
  return (
    <ShopProvider>
      {/* Logic: Wraps the entire application in the global ShopContext, giving all routes inside access to cart data, user auth, and functions. */}
      <Router>
        {/* Logic: Wraps the app in the React Router provider, enabling URL routing and browser history management. */}
        <AppContent />
      </Router>
    </ShopProvider>
  );
}

export default App;