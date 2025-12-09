import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download, Loader2, X } from "lucide-react";
import CardsService from "@/services/entities/CardsService";

export default function CardTransactionsModal({ isOpen, onClose, bCard }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && bCard?.id) {
      fetchTransactions();
    }
  }, [isOpen, bCard]);

  const fetchTransactions = async () => {
    if (!bCard?.id) return;
    setLoading(true);
    try {
      const response = await CardsService.getTransactions(bCard.id);
      if (response.success) {
        setTransactions(response.results);
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  const getTransactionTypeBadge = (type) => {
    const config = {
      charge: { color: "bg-red-100 text-red-800", text: "חיוב" },
      payment: { color: "bg-green-100 text-green-800", text: "תשלום" },
      refund: { color: "bg-blue-100 text-blue-800", text: "החזר" },
      fee: { color: "bg-yellow-100 text-yellow-800", text: "עמלה" },
    };
    const typeConfig = config[type] || {
      color: "bg-gray-100 text-gray-800",
      text: type,
    };
    return <Badge className={typeConfig.color}>{typeConfig.text}</Badge>;
  };

  const getStatusBadge = (status) => {
    const config = {
      completed: { color: "bg-green-100 text-green-800", text: "הושלם" },
      pending: { color: "bg-yellow-100 text-yellow-800", text: "ממתין" },
      failed: { color: "bg-red-100 text-red-800", text: "נכשל" },
    };
    const statusConfig = config[status] || {
      color: "bg-gray-100 text-gray-800",
      text: status,
    };
    return <Badge className={statusConfig.color}>{statusConfig.text}</Badge>;
  };

  const formatAmount = (amount, type) => {
    const prefix = ["charge", "fee"].includes(type) ? "-" : "+";
    return `${prefix}₪${Math.abs(amount || 0).toLocaleString()}`;
  };

  const handleDownload = () => {
    // In a real app, this would generate and download a PDF/CSV report
    alert("הורדת דוח עסקאות - תכונה בפיתוח");
  };

  if (!bCard) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl" dir="rtl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>עסקאות כרטיס {bCard.card_number}</DialogTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                הורד דוח
              </Button>
              <DialogClose asChild>
                <Button variant="ghost" size="icon">
                  <X className="w-4 h-4" />
                </Button>
              </DialogClose>
            </div>
          </div>
        </DialogHeader>

        <div className="mt-6">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
                <p className="text-gray-600">טוען עסקאות...</p>
              </div>
            </div>
          ) : transactions.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">אין עסקאות עבור כרטיס זה</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>תאריך</TableHead>
                  <TableHead>תיאור</TableHead>
                  <TableHead>בית עסק</TableHead>
                  <TableHead>סוג עסקה</TableHead>
                  <TableHead>סכום</TableHead>
                  <TableHead>סטטוס</TableHead>
                  <TableHead>אסמכתא</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      {new Date(
                        transaction.transaction_date
                      ).toLocaleDateString("he-IL")}
                    </TableCell>
                    <TableCell>{transaction.description || "-"}</TableCell>
                    <TableCell>{transaction.merchant || "-"}</TableCell>
                    <TableCell>
                      {getTransactionTypeBadge(transaction.transaction_type)}
                    </TableCell>
                    <TableCell
                      className={`font-medium ${
                        ["charge", "fee"].includes(transaction.transaction_type)
                          ? "text-red-600"
                          : "text-green-600"
                      }`}
                    >
                      {formatAmount(
                        transaction.amount,
                        transaction.transaction_type
                      )}
                    </TableCell>
                    <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                    <TableCell className="font-mono text-sm">
                      {transaction.reference_number || "-"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
