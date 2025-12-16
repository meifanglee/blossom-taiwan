import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Filter } from "lucide-react";
import { PRODUCTS } from "../services/mockDatabase";
import { useI18n } from "../services/i18n";

export const Catalog: React.FC = () => {
  const { t } = useI18n();
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const categories = [
    "All",
    "Birthday",
    "Anniversary",
    "Sympathy",
    "Just Because",
  ];

  const filteredProducts =
    categoryFilter === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === categoryFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <h1 className="text-3xl font-serif font-bold text-dark mb-4 md:mb-0">
          {t.nav.shop}
        </h1>

        {/* Filters */}
        <div className="flex items-center space-x-4 overflow-x-auto pb-2 md:pb-0">
          <Filter className="w-5 h-5 text-gray-400" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition ${
                categoryFilter === cat
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="group block"
          >
            <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition border border-gray-100 overflow-hidden">
              <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200 xl:aspect-w-7 xl:aspect-h-8">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-96 w-full object-cover object-center group-hover:opacity-75 transition"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {product.name}
                </h3>
                <p className="mt-1 text-xl font-bold text-primary">
                  NT$ {product.price}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
