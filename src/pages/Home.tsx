import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, CheckCircle, XCircle } from "lucide-react";
import { useI18n } from "../services/i18n";
import { calculateDeliveryFee, PRODUCTS } from "../services/mockDatabase";

export const Home: React.FC = () => {
  const { t } = useI18n();
  const [zipCode, setZipCode] = useState("");
  const [deliveryStatus, setDeliveryStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const checkZip = () => {
    const fee = calculateDeliveryFee(zipCode);
    if (fee !== null) {
      setDeliveryStatus("success");
    } else {
      setDeliveryStatus("error");
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-gray-900 h-[600px]">
        <img
          src="https://picsum.photos/id/152/1920/1080"
          alt="Flower Background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
              {t.hero.title}
            </h1>
            <p className="text-xl mb-8 text-gray-200">{t.hero.subtitle}</p>
            <Link
              to="/catalog"
              className="inline-flex items-center px-8 py-4 bg-accent hover:bg-yellow-600 text-dark font-bold rounded-full transition shadow-lg"
            >
              {t.hero.cta} <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Delivery Checker */}
      <div className="bg-white shadow-xl rounded-lg -mt-16 mx-4 md:mx-auto max-w-3xl relative z-10 p-8 border border-gray-100">
        <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex-grow w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t.hero.checkZip}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapPin className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-12 py-3 border-gray-300 rounded-md focus:ring-primary focus:border-primary sm:text-sm border"
                placeholder="e.g. 110 (Taipei Xinyi)"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
              />
            </div>
          </div>
          <button
            onClick={checkZip}
            className="w-full md:w-auto px-6 py-3 bg-primary text-white font-medium rounded-md hover:bg-green-800 transition mt-6 md:mt-0"
          >
            Check
          </button>
        </div>

        {deliveryStatus === "success" && (
          <div className="mt-4 p-3 bg-green-50 text-green-700 rounded-md flex items-center">
            <CheckCircle className="w-5 h-5 mr-2" />
            Great news! We deliver to {zipCode}.
          </div>
        )}
        {deliveryStatus === "error" && (
          <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-md flex items-center">
            <XCircle className="w-5 h-5 mr-2" />
            Sorry, we don't service this area yet.
          </div>
        )}
      </div>

      {/* Featured Products */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-serif font-bold text-center mb-12 text-dark">
          Best Sellers
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group"
            >
              <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 border border-gray-100">
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  {product.seasonal && (
                    <span className="absolute top-2 left-2 bg-accent text-white text-xs font-bold px-2 py-1 rounded">
                      SEASONAL
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">
                    {product.category}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-primary font-bold">
                      NT$ {product.price}
                    </span>
                    <span className="text-xs text-gray-400">
                      Rating: {product.rating}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
