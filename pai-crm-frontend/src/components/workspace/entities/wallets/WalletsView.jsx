import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Wallet, Eye, Loader2 } from "lucide-react"; // Changed BarChart2 to Eye as per outline's likely intent
import { Badge } from "@/components/ui/badge";
import WalletsService from "@/services/entities/WalletsService";

import WalletEditModal from "./WalletEditModal";
import WalletTransactionsModal from "./WalletTransactionsModal";
import EntityBanner from "@/components/common/EntityBanner";

const formatCurrency = (amount, currencyCode) => {
  if (typeof amount !== "number") return "-";

  const currencySymbols = {
    ILS: "₪",
    USD: "$",
    EUR: "€",
    GBP: "£",
  };

  const symbol = currencySymbols[currencyCode] || currencyCode;
  return `${amount.toLocaleString("he-IL", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${symbol}`;
};

const getStatusBadge = (status) => {
  const statusConfig = {
    1: { color: "bg-green-100 text-green-800", text: "פעיל" },
    99: { color: "bg-red-100 text-red-800", text: "חסום" },
    0: { color: "bg-gray-100 text-gray-800", text: "לא פעיל" },
  };
  const config = statusConfig[status] || statusConfig.active;
  return <Badge className={config.color}>{config.text}</Badge>;
};

export default function WalletsView({ entity, entityType }) {
  const [wallets, setWallets] = useState([]);
  const [loading, setLoading] = useState(true);
  // Renamed isModalOpen to isEditModalOpen
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  // Consolidated editingWallet and selectedWalletForTransactions into selectedWallet
  const [selectedWallet, setSelectedWallet] = useState(null);

  const [isTransactionsModalOpen, setIsTransactionsModalOpen] = useState(false);

  const fetchWallets = async () => {
    setLoading(true);
    console.log("fatches wallets");
    const { success, results } = await WalletsService.getForEntity(
      entity.id_entity
    );
    console.log("wallets",results)
    if (success) {
      setWallets(results);
    }
    setLoading(false);
  };

  useEffect(() => {
    // Added condition for fetchWallets as per outline
    if (entity?.id_entity && entityType) {
      fetchWallets();
    }

    // Update page title
    const entityTitle = entityType === "agent" ? "משווק" : "לקוח";
    const idValue =
      entityType === "agent"
        ? entity.agent_number
        : entity.internal_id || entity.id_number;
    document.title = `ארנקים - ${entityTitle}: ${entity.first_name} ${entity.last_name} [${idValue}] - מערכת PAI`;

    return () => {
      document.title = "מערכת PAI";
    };
  }, [entity?.id_entity, entityType]); // Updated dependency array as per outline

  const handleAddNew = () => {
    setSelectedWallet(null); // Indicates a new wallet
    setIsEditModalOpen(true);
  };

  const handleEdit = (wallet) => {
    setSelectedWallet(wallet); // Sets wallet to be edited
    setIsEditModalOpen(true);
  };

  const handleSave = async (walletData) => {
    setLoading(true); // Indicate saving is in progress
    let success = false;
    if (walletData.id) {
      // Editing existing wallet
      const { success: updateSuccess } = await WalletsService.update(
        walletData.id,
        walletData
      );
      success = updateSuccess;
    } else {
      // Adding new wallet - The API needs entityId and entityType to create a wallet
      const { success: createSuccess } = await WalletsService.create(
        walletData
      );
      success = createSuccess;
    }

    if (success) {
      await fetchWallets(); // Re-fetch all wallets to ensure consistency
      setIsEditModalOpen(false); // Updated modal state
      setSelectedWallet(null); // Clear selected wallet
    } else {
      alert("שגיאה בשמירת הארנק. אנא נסה שוב."); // Generic error message
    }
    setLoading(false);
  };

  const handleDelete = async (walletId) => {
    if (confirm("האם אתה בטוח שברצונך למחוק ארנק זה?")) {
      setLoading(true);
      const { success } = await WalletsService.delete(walletId);
      if (success) {
        await fetchWallets(); // Re-fetch after deletion
      } else {
        alert("שגיאה במחיקת הארנק. אנא נסה שוב."); // Generic error message
      }
      setLoading(false);
    }
  };

  const handleViewTransactions = (wallet) => {
    console.log("Viewing transactions for wallet:", wallet);
    setSelectedWallet(wallet); // Set selected wallet for transactions
    setIsTransactionsModalOpen(true);
    
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <EntityBanner entity={entity} entityType={entityType} />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Wallet className="w-5 h-5" />
              ארנקים{" "}
              <span className="text-sm text-gray-500">({wallets.length})</span>
            </CardTitle>
            {/* <Button onClick={handleAddNew} className="gap-2">
              <Plus className="w-4 h-4" />
              הוסף ארנק
            </Button> */}
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8 flex justify-center items-center">
                <Loader2 className="w-6 h-6 animate-spin text-gray-500 mr-2" />
                טוען ארנקים...
              </div>
            ) : wallets.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Wallet className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  אין ארנקים
                </h3>
                <p className="text-gray-500 mb-4">
                  ל{entityType === "customer" ? "לקוח" : "משווק"} זה אין ארנקים
                  רשומים במערכת
                </p>
                {/* <Button onClick={handleAddNew} variant="outline">
                  הוסף ארנק ראשון
                </Button> */}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {wallets.map((wallet) => (
                  <div
                    key={wallet.id}
                    className="border rounded-lg p-4 bg-white shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-lg">
                          {wallet.currency_name} ({wallet.currency_code})
                        </h4>
                        {getStatusBadge(wallet.wallet_status_id)}
                      </div>
                      <p className="text-2xl font-bold text-gray-800 mb-2">
                        {formatCurrency(wallet.balance, wallet.currency_code)}
                      </p>
                      <p className="text-sm text-gray-500">
                        מספר ארנק: {wallet.wallet_number}
                      </p>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleViewTransactions(wallet)}
                      >
                        <Eye className="w-4 h-4 ml-2" />{" "}
                        {/* Changed icon from BarChart2 to Eye */}
                        צפה בתנועות
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(wallet)}
                        title="עריכת ארנק"
                      >
                        <Edit className="w-4 h-4 text-gray-500" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(wallet.id)}
                        title="מחק ארנק"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <WalletEditModal
          wallet={selectedWallet} // Updated prop
          entity={entity} // Pass full entity object
          entityType={entityType} // Pass entityType separately
          isOpen={isEditModalOpen} // Updated prop
          onClose={() => {
            setIsEditModalOpen(false);
            setSelectedWallet(null);
          }} // Updated onClose logic
          onSave={handleSave}
        />

        <WalletTransactionsModal
          entity={entity} // Pass full entity object
          wallet={selectedWallet} // Updated prop
          isOpen={isTransactionsModalOpen}
          onClose={() => {
            setIsTransactionsModalOpen(false);
            setSelectedWallet(null);
          }} 
        />
      </div>
    </div>
  );
}
