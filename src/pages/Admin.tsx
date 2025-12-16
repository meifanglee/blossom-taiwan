import React from "react";
import { MOCK_ORDERS } from "../services/mockDatabase";

export const Admin: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold mb-8">Florist Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-xs uppercase font-bold">
            Orders Today
          </p>
          <p className="text-3xl font-bold text-primary">12</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-xs uppercase font-bold">
            Pending Arrangement
          </p>
          <p className="text-3xl font-bold text-yellow-500">4</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-xs uppercase font-bold">
            Out for Delivery
          </p>
          <p className="text-3xl font-bold text-blue-500">3</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-xs uppercase font-bold">
            Revenue (Month)
          </p>
          <p className="text-3xl font-bold text-green-600">NT$ 128k</p>
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b bg-gray-50">
          <h2 className="font-bold text-gray-700">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Recipient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Delivery Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {MOCK_ORDERS.map((order) => (
                <tr key={order.id}>
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-primary">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {order.recipientName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {order.deliveryDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    NT$ {order.total}
                  </td>
                </tr>
              ))}
              {/* Dummy Rows for visual filling */}
              <tr>
                <td className="px-6 py-4 whitespace-nowrap font-medium text-primary">
                  ord_9989
                </td>
                <td className="px-6 py-4 whitespace-nowrap">Wang Wei</td>
                <td className="px-6 py-4 whitespace-nowrap">2023-10-17</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 bg-yellow-100 text-yellow-800 rounded-full text-xs font-bold">
                    Pending
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">NT$ 1,800</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
