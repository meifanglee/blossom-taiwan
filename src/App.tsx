import React, { useState } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Catalog } from "./pages/Catalog";
import { ProductDetail } from "./pages/ProductDetail";
import { CartCheckout } from "./pages/CartCheckout";
import { Account } from "./pages/Account";
import { Admin } from "./pages/Admin";
import { I18nContext, translations } from "./services/i18n";
import type { Language } from "./services/i18n";
import type { CartItem } from "./types";

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>("en");
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: CartItem) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (indexToRemove: number) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      <HashRouter>
        <Layout cartCount={cart.length}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route
              path="/product/:id"
              element={<ProductDetail addToCart={addToCart} />}
            />
            <Route
              path="/cart"
              element={
                <CartCheckout
                  cart={cart}
                  removeFromCart={removeFromCart}
                  clearCart={clearCart}
                />
              }
            />
            <Route path="/account" element={<Account />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Layout>
      </HashRouter>
    </I18nContext.Provider>
  );
};

export default App;
