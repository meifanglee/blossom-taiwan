import React from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Menu, X, Globe, ShieldCheck } from "lucide-react";
import { useI18n } from "../services/i18n";

interface LayoutProps {
  children: React.ReactNode;
  cartCount: number;
}

export const Layout: React.FC<LayoutProps> = ({ children, cartCount }) => {
  const { t, lang, setLang } = useI18n();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const toggleLang = () => {
    setLang(lang === "en" ? "zh-TW" : "en");
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-dark">
      {/* Top Banner */}
      <div className="bg-primary text-white text-xs text-center py-2 px-4">
        <span>Free delivery on orders over NT$3000 | 滿額 NT$3000 免運費</span>
      </div>

      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link
                to="/"
                className="text-2xl font-serif font-bold text-primary"
              >
                Blossom<span className="text-accent">.tw</span>
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className="text-gray-600 hover:text-primary transition"
              >
                {t.nav.home}
              </Link>
              <Link
                to="/catalog"
                className="text-gray-600 hover:text-primary transition"
              >
                {t.nav.shop}
              </Link>
              <Link
                to="/account"
                className="text-gray-600 hover:text-primary transition"
              >
                {t.nav.account}
              </Link>
              <Link
                to="/admin"
                className="text-gray-600 hover:text-primary transition text-xs uppercase tracking-widest"
              >
                {t.nav.admin}
              </Link>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleLang}
                className="p-2 text-gray-600 hover:text-primary flex items-center text-sm font-bold"
              >
                <Globe className="w-4 h-4 mr-1" />
                {lang === "en" ? "EN" : "中文"}
              </button>
              <Link
                to="/cart"
                className="p-2 text-gray-600 hover:text-primary relative"
              >
                <ShoppingBag className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-accent rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
              <div className="md:hidden">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="p-2 text-gray-600"
                >
                  {isMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link
                to="/"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
              >
                {t.nav.home}
              </Link>
              <Link
                to="/catalog"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
              >
                {t.nav.shop}
              </Link>
              <Link
                to="/account"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
              >
                {t.nav.account}
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <footer className="bg-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-serif text-xl mb-4 text-secondary">
              Blossom.tw
            </h3>
            <p className="text-gray-400 text-sm">
              Bringing the freshest blooms to your doorstep in Taiwan.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>All Bouquets</li>
              <li>Same Day Delivery</li>
              <li>Subscriptions</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Cookie Policy</li>
            </ul>
          </div>
          <div>
            <div className="flex items-center mb-4">
              <ShieldCheck className="w-5 h-5 mr-2 text-green-400" />
              <span className="text-sm font-semibold">
                Secure Payment by Stripe
              </span>
            </div>
            <p className="text-xs text-gray-500">
              We do not store credit card details. All payments are processed
              securely via Stripe.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
