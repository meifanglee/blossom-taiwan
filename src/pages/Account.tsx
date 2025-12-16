import React, { useState } from "react";
import { User as UserIcon, MapPin, Download, Trash, Save } from "lucide-react";
import { MOCK_USER } from "../services/mockDatabase";
import { useI18n } from "../services/i18n";

export const Account: React.FC = () => {
  const { t } = useI18n();
  const [user, setUser] = useState(MOCK_USER);
  const [isEditing, setIsEditing] = useState(false);

  const handleExport = () => {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(user));
    const downloadAnchorNode = document.createElement("a");
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "my_personal_data.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleDelete = () => {
    if (
      window.confirm(
        "Are you sure? This will anonymize your personal data in compliance with GDPR. Past order records will be retained for tax purposes but dissociated from your identity."
      )
    ) {
      // Logic to call API
      alert("Account anonymized.");
      setUser({
        ...user,
        firstName: "Deleted",
        lastName: "User",
        email: "deleted@anon.com",
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold">
          {user.firstName[0]}
        </div>
        <div>
          <h1 className="text-3xl font-serif font-bold">
            {t.account.welcome}, {user.firstName}
          </h1>
          <p className="text-gray-500">{user.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sidebar Menu */}
        <div className="space-y-2">
          <div className="p-4 bg-white shadow-sm rounded-lg cursor-pointer border-l-4 border-primary font-medium">
            Profile & Security
          </div>
          <div className="p-4 bg-white shadow-sm rounded-lg cursor-pointer hover:bg-gray-50 text-gray-600">
            Order History
          </div>
          <div className="p-4 bg-white shadow-sm rounded-lg cursor-pointer hover:bg-gray-50 text-gray-600">
            Addresses
          </div>
        </div>

        {/* Main Content */}
        <div className="md:col-span-2 space-y-8">
          {/* Personal Info */}
          <div className="bg-white p-6 shadow-sm rounded-xl border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center">
                <UserIcon className="w-5 h-5 mr-2" /> Personal Information
              </h2>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="text-sm text-primary font-bold underline"
              >
                {isEditing ? "Cancel" : "Edit"}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  First Name
                </label>
                <input
                  disabled={!isEditing}
                  value={user.firstName}
                  onChange={(e) =>
                    setUser({ ...user, firstName: e.target.value })
                  }
                  className="w-full p-2 border rounded bg-gray-50 disabled:bg-gray-100"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Last Name
                </label>
                <input
                  disabled={!isEditing}
                  value={user.lastName}
                  onChange={(e) =>
                    setUser({ ...user, lastName: e.target.value })
                  }
                  className="w-full p-2 border rounded bg-gray-50 disabled:bg-gray-100"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-xs text-gray-500 mb-1">
                  Email
                </label>
                <input
                  disabled={!isEditing}
                  value={user.email}
                  className="w-full p-2 border rounded bg-gray-50 disabled:bg-gray-100"
                />
              </div>
            </div>
            {isEditing && (
              <button className="mt-4 flex items-center px-4 py-2 bg-primary text-white rounded-md text-sm">
                <Save className="w-4 h-4 mr-2" /> {t.account.save}
              </button>
            )}
          </div>

          {/* Addresses */}
          <div className="bg-white p-6 shadow-sm rounded-xl border border-gray-100">
            <h2 className="text-xl font-bold flex items-center mb-6">
              <MapPin className="w-5 h-5 mr-2" /> Address Book
            </h2>
            {user.addresses.map((addr) => (
              <div
                key={addr.id}
                className="p-4 border rounded-lg bg-gray-50 flex justify-between items-center"
              >
                <div>
                  <p className="font-bold">{addr.line1}</p>
                  <p className="text-sm text-gray-500">
                    {addr.zipCode} {addr.city}
                  </p>
                </div>
                <button className="text-gray-400 hover:text-red-500">
                  <Trash className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* GDPR Section */}
          <div className="bg-white p-6 shadow-sm rounded-xl border border-red-100">
            <h2 className="text-xl font-bold flex items-center mb-6 text-dark">
              {t.account.gdprTitle}
            </h2>

            <div className="space-y-4">
              <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={user.marketingConsent}
                  onChange={(e) =>
                    setUser({ ...user, marketingConsent: e.target.checked })
                  }
                  className="w-5 h-5 text-primary rounded focus:ring-primary"
                />
                <span className="ml-3 text-gray-700">
                  {t.account.marketing}
                </span>
              </label>

              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t">
                <button
                  onClick={handleExport}
                  className="flex-1 flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700"
                >
                  <Download className="w-4 h-4 mr-2" /> {t.account.exportData}
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 flex items-center justify-center px-4 py-2 border border-red-200 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                >
                  <Trash className="w-4 h-4 mr-2" /> {t.account.deleteAccount}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
