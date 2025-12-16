import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Truck, Shield, Star } from "lucide-react";
import { PRODUCTS } from "../services/mockDatabase";
import { useI18n } from "../services/i18n";
import type { CartItem } from "../types";

interface ProductDetailProps {
  addToCart: (item: CartItem) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useI18n();
  const product = PRODUCTS.find((p) => p.id === id);

  const [hasVase, setHasVase] = useState(false);
  const [hasChocolates, setHasChocolates] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState("");

  if (!product) return <div>Product not found</div>;

  const vasePrice = 300;
  const chocolatesPrice = 450;

  const totalPrice =
    product.price +
    (hasVase ? vasePrice : 0) +
    (hasChocolates ? chocolatesPrice : 0);

  const handleAddToCart = () => {
    if (!deliveryDate) {
      alert("Please select a delivery date");
      return;
    }
    addToCart({
      ...product,
      quantity: 1,
      hasVase,
      hasChocolates,
      vasePrice,
      chocolatesPrice,
    });
    // In a real app, we'd store the selected delivery date in the cart item or context
    navigate("/cart");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <img
              src="https://picsum.photos/id/30/200/200"
              alt="Detail"
              className="rounded-lg cursor-pointer opacity-70 hover:opacity-100"
            />
            <img
              src="https://picsum.photos/id/40/200/200"
              alt="Detail"
              className="rounded-lg cursor-pointer opacity-70 hover:opacity-100"
            />
            <img
              src="https://picsum.photos/id/50/200/200"
              alt="Detail"
              className="rounded-lg cursor-pointer opacity-70 hover:opacity-100"
            />
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-6">
            <h1 className="text-3xl font-serif font-bold text-dark mb-2">
              {product.name}
            </h1>
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex text-yellow-400">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <span className="text-gray-500 text-sm">
                ({product.rating} reviews)
              </span>
            </div>
            <p className="text-3xl font-bold text-primary">NT$ {totalPrice}</p>
          </div>

          <p className="text-gray-600 mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* Customization */}
          <div className="bg-gray-50 p-6 rounded-xl mb-8 border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">
              Customize your gift
            </h3>

            <label className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 mb-3 cursor-pointer hover:border-primary transition">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={hasVase}
                  onChange={(e) => setHasVase(e.target.checked)}
                  className="h-5 w-5 text-primary focus:ring-primary border-gray-300 rounded"
                />
                <span className="ml-3 font-medium">{t.product.addVase}</span>
              </div>
              <span className="text-gray-500">+ NT$ {vasePrice}</span>
            </label>

            <label className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 cursor-pointer hover:border-primary transition">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={hasChocolates}
                  onChange={(e) => setHasChocolates(e.target.checked)}
                  className="h-5 w-5 text-primary focus:ring-primary border-gray-300 rounded"
                />
                <span className="ml-3 font-medium">
                  {t.product.addChocolates}
                </span>
              </div>
              <span className="text-gray-500">+ NT$ {chocolatesPrice}</span>
            </label>
          </div>

          {/* Delivery Date */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.product.deliveryDate}
            </label>
            <input
              type="date"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
              value={deliveryDate}
              onChange={(e) => setDeliveryDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
            />
          </div>

          {/* Actions */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-primary text-white py-4 rounded-full font-bold text-lg hover:bg-green-800 transition shadow-lg flex justify-center items-center"
          >
            {t.product.addToCart} - NT$ {totalPrice}
          </button>

          <div className="mt-6 flex items-center justify-center space-x-8 text-sm text-gray-500">
            <div className="flex items-center">
              <Truck className="w-4 h-4 mr-2" /> Local Delivery
            </div>
            <div className="flex items-center">
              <Shield className="w-4 h-4 mr-2" /> Freshness Guarantee
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
