import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, CreditCard, Check, Lock } from "lucide-react";
import { calculateDeliveryFee } from "../services/mockDatabase";
import type { CartItem } from "../types";
import { useI18n } from "../services/i18n";

interface CheckoutProps {
  cart: CartItem[];
  removeFromCart: (index: number) => void;
  clearCart: () => void;
}

export const CartCheckout: React.FC<CheckoutProps> = ({
  cart,
  removeFromCart,
  clearCart,
}) => {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Cart, 2: Delivery, 3: Payment, 4: Success

  // Form State
  const [zip, setZip] = useState("");
  const [deliveryFee, setDeliveryFee] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  // Calculations
  const subtotal = cart.reduce((sum, item) => {
    let itemTotal = item.price;
    if (item.hasVase) itemTotal += item.vasePrice;
    if (item.hasChocolates) itemTotal += item.chocolatesPrice;
    return sum + itemTotal;
  }, 0);

  // Calculate delivery fee when zip changes
  useEffect(() => {
    if (zip.length >= 3) {
      const fee = calculateDeliveryFee(zip);
      setDeliveryFee(fee || 0);
    }
  }, [zip]);

  const total = subtotal + deliveryFee;

  // Step 3: Payment (Simulated Stripe)
  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate network delay for Stripe API call
    setTimeout(() => {
      setIsProcessing(false);
      setStep(4); // Success
      clearCart();
    }, 2000);
  };

  if (cart.length === 0 && step === 1) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <button
          onClick={() => navigate("/catalog")}
          className="text-primary underline"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-serif font-bold mb-4">
          Thank you for your order!
        </h2>
        <p className="text-gray-600 mb-8">
          Order #ORD-{Math.floor(Math.random() * 10000)} has been placed
          successfully.
        </p>
        <button
          onClick={() => navigate("/")}
          className="px-8 py-3 bg-primary text-white rounded-full"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold mb-8 text-center">
        {t.checkout.title}
      </h1>

      {/* Progress Bar */}
      <div className="flex justify-center mb-12">
        <div className="flex items-center space-x-4">
          <span
            className={`w-8 h-8 flex items-center justify-center rounded-full ${step >= 1 ? "bg-primary text-white" : "bg-gray-200"}`}
          >
            1
          </span>
          <div className="w-16 h-1 bg-gray-200">
            <div
              className={`h-full bg-primary transition-all ${step >= 2 ? "w-full" : "w-0"}`}
            ></div>
          </div>
          <span
            className={`w-8 h-8 flex items-center justify-center rounded-full ${step >= 2 ? "bg-primary text-white" : "bg-gray-200"}`}
          >
            2
          </span>
          <div className="w-16 h-1 bg-gray-200">
            <div
              className={`h-full bg-primary transition-all ${step >= 3 ? "w-full" : "w-0"}`}
            ></div>
          </div>
          <span
            className={`w-8 h-8 flex items-center justify-center rounded-full ${step >= 3 ? "bg-primary text-white" : "bg-gray-200"}`}
          >
            3
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Steps */}
        <div className="lg:col-span-2">
          {/* Step 1: Cart Review */}
          {step === 1 && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-6">{t.checkout.step1}</h2>
              {cart.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="flex py-4 border-b last:border-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="ml-4 flex-grow">
                    <div className="flex justify-between mb-1">
                      <h3 className="font-bold">{item.name}</h3>
                      <button
                        onClick={() => removeFromCart(index)}
                        className="text-red-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-primary font-bold">NT$ {item.price}</p>
                    <div className="text-sm text-gray-500 mt-2">
                      {item.hasVase && (
                        <div className="flex justify-between">
                          <span>+ Glass Vase</span>
                          <span>NT$ {item.vasePrice}</span>
                        </div>
                      )}
                      {item.hasChocolates && (
                        <div className="flex justify-between">
                          <span>+ Chocolates</span>
                          <span>NT$ {item.chocolatesPrice}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div className="mt-6 text-right">
                <button
                  onClick={() => setStep(2)}
                  className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-green-800 transition"
                >
                  Proceed to Delivery
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Delivery Info */}
          {step === 2 && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-6">{t.checkout.step2}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Recipient Name
                  </label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Recipient Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full p-3 border rounded-md"
                    placeholder="0912-345-678"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address Line 1
                  </label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md"
                    placeholder="No. 123, Section 4, Xinyi Road"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <select className="w-full p-3 border rounded-md">
                    <option>Taipei City</option>
                    <option>New Taipei City</option>
                    <option>Kaohsiung City</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Zip Code
                  </label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md"
                    placeholder="110"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Enter a valid zip (e.g., 110, 220) to calculate fee.
                  </p>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Card Message
                  </label>
                  <textarea
                    className="w-full p-3 border rounded-md"
                    rows={3}
                    placeholder="Write a personal note..."
                  ></textarea>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <button
                  onClick={() => setStep(1)}
                  className="text-gray-500 hover:text-dark"
                >
                  Back
                </button>
                <button
                  onClick={() => {
                    if (deliveryFee === 0)
                      alert(
                        "Please enter a valid Zip Code (100, 104, 106, 110, 220)"
                      );
                    else setStep(3);
                  }}
                  className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-green-800 transition"
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Payment (Stripe Visual Mock) */}
          {step === 3 && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">{t.checkout.step3}</h2>
                <div className="flex items-center text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
                  <Lock className="w-3 h-3 mr-1" /> SSL Encrypted
                </div>
              </div>

              {/* Simulated Payment Element */}
              <form id="payment-form" onSubmit={handlePayment}>
                <div className="mb-6 p-4 border rounded-lg bg-gray-50">
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
                    Card Information
                  </label>
                  <div className="bg-white border rounded-md p-3 flex items-center">
                    <CreditCard className="text-gray-400 mr-3 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="0000 0000 0000 0000"
                      className="w-full outline-none text-gray-700"
                      maxLength={19}
                      required
                    />
                    <div className="flex w-32 border-l pl-3 ml-3">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-1/2 outline-none"
                        required
                      />
                      <input
                        type="text"
                        placeholder="CVC"
                        className="w-1/2 outline-none text-right"
                        required
                      />
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    This is a secure simulation. No real money is charged.
                  </p>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email for Receipt
                  </label>
                  <input
                    type="email"
                    className="w-full p-3 border rounded-md"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-gray-500 hover:text-dark"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className={`px-8 py-3 bg-primary text-white rounded-lg hover:bg-green-800 transition flex items-center ${isProcessing ? "opacity-75 cursor-not-allowed" : ""}`}
                  >
                    {isProcessing ? "Processing..." : `Pay NT$ ${total}`}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-6 rounded-xl sticky top-24">
            <h3 className="text-lg font-bold mb-4 border-b pb-2">
              {t.checkout.summary}
            </h3>
            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>NT$ {subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>{t.checkout.deliveryFee}</span>
                <span>{deliveryFee === 0 ? "--" : `NT$ ${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (5%)</span>
                <span>NT$ {Math.floor(subtotal * 0.05)}</span>
              </div>
            </div>
            <div className="border-t pt-4 flex justify-between items-center">
              <span className="font-bold text-lg">{t.checkout.total}</span>
              <span className="font-bold text-xl text-primary">
                NT$ {total + Math.floor(subtotal * 0.05)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
