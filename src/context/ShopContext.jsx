import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. CREATING THE CONTEXT
// Think of Context as a global storage box. Instead of passing data (like the cart) 
// manually from parent to child to grandchild components, we put it in this box 
// so any page in the app can grab what it needs instantly.
const ShopContext = createContext();

// 2. CREATING A CUSTOM HOOK
// This is a shortcut. Instead of typing `useContext(ShopContext)` in every single file, 
// we create `useShop()`. Now, any file can just call `useShop()` to open the global storage box.
export const useShop = () => useContext(ShopContext);

// 3. THE PROVIDER COMPONENT
// This component will wrap around our entire app (in App.jsx). 
// The `{ children }` represents all the other pages and components inside our app.
export const ShopProvider = ({ children }) => {
  

  // For our states, we pass a function () => {} inside useState. 
  // This tells React to only run this check ONCE when the app first loads, which saves memory.
  const [cart, setCart] = useState(() => {
    // Look inside the browser's memory (localStorage) to see if we left anything in the cart last time.
    const savedCart = localStorage.getItem('nxt-cart');
    // If we found saved data, convert it from a text string back into a JavaScript array (JSON.parse).
    // If there's nothing saved, just start with an empty array [].
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('nxt-favorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    // Checks if the user is already logged in. If not, default to 'false'.
    return JSON.parse(localStorage.getItem('nxt-loggedin')) || false;
  });

  const [userProfile, setUserProfile] = useState(() => {
    const savedProfile = localStorage.getItem('nxt-profile');
    // If the user has saved profile info, load it. 
    // Otherwise, provide this default "Anand" profile to start with.
    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          name: 'Anand',
          email: 'anand.exclusive@nxt.com',
          phone: '+91 7569926990',
          memberSince: 'October 2025',
        };
  });

  const [savedAddresses, setSavedAddresses] = useState(() => {
    const storedAddresses = localStorage.getItem('nxt-addresses');
    // Loads saved addresses, or provides a default Warangal address if it's their first time.
    return storedAddresses
      ? JSON.parse(storedAddresses)
      : [
          {
            id: 1,
            name: 'Anand',
            line1: 'NXT Institute of Advanced Technologies',
            city: 'WARANGAL',
            state: 'Telangana',
            zip: '506135',
            country: 'India',
            isDefault: true,
          },
        ];
  });

  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem('nxt-orders');
    return savedOrders
      ? JSON.parse(savedOrders)
      : [
          {
            id: 'NXT-847291',
            date: 'May 12, 2026',
            total: '$1,250',
            status: 'Processing',
            item: 'Apple Watch Hermès Series 10',
          },
        ];
  });

  // ==========================================
  // USE-EFFECTS (The "Watchers")
  // ==========================================
  // useEffect acts like a security camera watching a specific variable.
  // The array at the end (e.g., [cart]) tells React: "Only run this code when the 'cart' changes."

  useEffect(() => {
    // Whenever the cart changes, turn the array into a text string (JSON.stringify) 
    // and save it to the browser's memory so it isn't lost if the user refreshes the page.
    localStorage.setItem('nxt-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('nxt-favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('nxt-loggedin', JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('nxt-profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('nxt-addresses', JSON.stringify(savedAddresses));
  }, [savedAddresses]);

  useEffect(() => {
    localStorage.setItem('nxt-orders', JSON.stringify(orders));
  }, [orders]);


  // ==========================================
  // GLOBAL FUNCTIONS (Actions any page can use)
  // ==========================================

  const addToCart = (item) => {
    setCart((prevCart) => {
      // Step 1: Check if the exact watch (by its reference number) is already in the cart.
      const existingItem = prevCart.find(
        (cartItem) => cartItem.ref === item.ref
      );

      if (existingItem) {
        // Step 2a: If it IS already in the cart, we use .map() to go through the cart.
        // When we find the matching watch, we copy its details (...cartItem) and increase the quantity by 1.
        return prevCart.map((cartItem) =>
          cartItem.ref === item.ref
            ? { ...cartItem, quantity: (cartItem.quantity || 1) + 1 }
            : cartItem
        );
      }
      // Step 2b: If it is NOT in the cart yet, we copy the whole previous cart (...prevCart),
      // add the new item (...item), and set its starting quantity to 1.
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (ref, amount) => {
    setCart((prevCart) =>
      // Go through every item in the cart.
      prevCart.map((item) => {
        // Find the specific item the user clicked on.
        if (item.ref === ref) {
          // Calculate the new quantity (e.g., current quantity + 1 or - 1).
          const newQuantity = (item.quantity || 1) + amount;
          // Math check: Don't let the quantity go below 1. 
          // If it's safe, update it. If not, just return the item as it was.
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item; // Ignore items we aren't trying to update.
      })
    );
  };

  const removeFromCart = (ref) =>
    // .filter() keeps only the items that DO NOT match the reference number we passed in.
    // This effectively deletes the item from the array.
    setCart((prevCart) => prevCart.filter((item) => item.ref !== ref));

  const toggleFavorite = (item) => {
    setFavorites((prevFavs) => {
      // Check if the item is already in the favorites list.
      const exists = prevFavs.find((fav) => fav.ref === item.ref);
      
      // If it exists, the user is trying to "un-favorite" it. We remove it using .filter().
      if (exists) return prevFavs.filter((fav) => fav.ref !== item.ref);
      
      // If it doesn't exist, the user is trying to "favorite" it. We add it to the array.
      return [...prevFavs, item];
    });
  };

  // Simple functions to flip the login switch to True or False.
  const login = () => setIsLoggedIn(true);
  const logout = () => setIsLoggedIn(false);

  const updateUserProfile = (newDetails) =>
    // The spread operator (...) copies the old profile, then copies the new details on top of it, 
    // overwriting anything that changed (like updating a phone number).
    setUserProfile({ ...userProfile, ...newDetails });

  const addAddress = (newAddress) => {
    const addressObj = {
      // Date.now() gives us the exact current millisecond. This is a quick trick to generate a unique ID.
      id: Date.now(),
      ...newAddress,
      // If this is their first address (array length is 0), automatically make it their default.
      isDefault: savedAddresses.length === 0,
    };
    // Keep old addresses, and add this new one to the end of the list.
    setSavedAddresses([...savedAddresses, addressObj]);
  };

  const removeAddress = (id) =>
    // Keep all addresses EXCEPT the one whose ID matches the one we want to delete.
    setSavedAddresses(savedAddresses.filter((addr) => addr.id !== id));

  const placeOrder = (totalAmount) => {
    // Safety check: Don't place an order if the cart is empty.
    if (cart.length === 0) return;
    
    // If they bought 1 item, name the order after that item. If they bought multiple, summarize it.
    const itemName =
      cart.length === 1 ? cart[0].name : `${cart.length} Luxury Timepieces`;
      
    const newOrder = {
      // Generate a random 6-digit order number for the receipt (e.g. NXT-123456).
      id: `NXT-${Math.floor(Math.random() * 900000) + 100000}`,
      // Get today's date formatted nicely (e.g., "May 21, 2026").
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      total: `$${totalAmount}`,
      status: 'Processing',
      item: itemName,
    };
    
    // Add the brand new order to the VERY FRONT of the orders list so it shows up first.
    setOrders([newOrder, ...orders]);
    // The order is placed, so we must empty the shopping cart.
    setCart([]);
  };

  // ==========================================
  // THE RETURN STATEMENT
  // ==========================================
  // We pass every single variable and function we created above into the 'value' prop.
  // This is what unlocks them so `Navbar`, `Cart`, or `Home` can actually use them.
  return (
    <ShopContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        favorites,
        toggleFavorite,
        isLoggedIn,
        login,
        logout,
        userProfile,
        updateUserProfile,
        savedAddresses,
        addAddress,
        removeAddress,
        orders,
        placeOrder,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};