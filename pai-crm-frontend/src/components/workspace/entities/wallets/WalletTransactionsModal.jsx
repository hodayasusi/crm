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
import { Download, Loader2, X } from "lucide-react";
import WalletsService from "@/services/entities/WalletsService";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
export default function WalletTransactionsModal({
  isOpen,
  onClose,
  wallet,
  entity,
}) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && (wallet?.id_wallet || wallet?.id)) {
      fetchTransactions();
    }
  }, [isOpen, wallet]);

  const fetchTransactions = async () => {
    const walletId = wallet?.id_wallet || wallet?.id;
    if (!walletId) return;

    setLoading(true);
    try {
      const response = await WalletsService.getTransactions(
        entity.id_entity,
        walletId
      );

      // ✅ כאן היה הבאג: התייחסנו ל-result במקום ל-results
      if (response.success && Array.isArray(response.results)) {
        let txs = [...response.results];

        // מיון לפי תאריך (אם קיים) או לפי סדר הופעה
        txs.sort(
          (a, b) =>
            new Date(a.transaction_date_value) -
            new Date(b.transaction_date_value)
        );

        // מחשב אם כל עסקה היא הכנסה או הוצאה לפי שינוי יתרה
        const computed = txs.map((tx, i) => {
          const prev = i > 0 ? txs[i - 1] : null;
          let isPositive = false;

          if (prev) {
            // אם היתרה עלתה -> הכנסה
            isPositive = tx.balance > prev.balance;
          } else {
            // העסקה הראשונה - לפי הסכום עצמו
            isPositive = tx.amount > 0;
          }

          return { ...tx, isPositive };
        });

        setTransactions(computed.reverse()); // מהחדש לישן
      } else {
        console.error("Failed to load transactions:", response);
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!transactions || transactions.length === 0) {
      alert("אין נתונים להורדה");
      return;
    }

    // ממירים את הנתונים למבנה שמוכן ל-XLSX
    const data = transactions.map((tx) => ({
      תאריך: new Date(tx.transaction_date_value).toLocaleString("he-IL"),
      תיאור: tx.details,
      סכום: tx.amount,
      יתרה: tx.balance,
      "סוג פעולה": tx.balance - tx.amount >= 0 ? "הכנסה" : "הוצאה",
    }));

    // יוצרים Workbook ו-Worksheet
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "עסקאות");

    // עיצוב בסיסי: צבע סכום לפי חיובי/שלילי
    const range = XLSX.utils.decode_range(ws["!ref"]);
    for (let R = 1; R <= range.e.r; ++R) {
      // מתחילים מ-1 כי שורה 0 היא הכותרת
      const cell_address = { c: 2, r: R }; // עמודה 2 = סכום
      const cell_ref = XLSX.utils.encode_cell(cell_address);
      if (ws[cell_ref]) {
        ws[cell_ref].s = {
          font: {
            color: { rgb: ws[cell_ref].v >= 0 ? "008000" : "FF0000" }, // ירוק/אדום
          },
        };
      }
    }

    // יוצרים קובץ ומורידים
    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const filename = `transactions_${wallet?.wallet_name || "wallet"}_${
      new Date().toISOString().split("T")[0]
    }.xlsx`;
    saveAs(new Blob([wbout], { type: "application/octet-stream" }), filename);
  };

  if (!wallet) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl" dir="rtl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>
              עסקאות ארנק {wallet.wallet_number} ({wallet.currency_code})
            </DialogTitle>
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
              <p className="text-gray-500">אין עסקאות עבור ארנק זה</p>
            </div>
          ) : (
            <div className="max-h-[70vh] overflow-y-auto border rounded-lg shadow-sm">
              <Table>
                <TableHeader className="sticky top-0 bg-white z-10">
                  <TableRow>
                    <TableHead className="text-right">תאריך</TableHead>
                    <TableHead className="text-right">תיאור</TableHead>
                    <TableHead className="text-right">סכום</TableHead>
                    <TableHead className="text-right">עמלה</TableHead>
                    <TableHead className="text-right">מטבע</TableHead>
                    <TableHead className="text-right">יתרה</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((tx, index) => (
                    <TableRow key={tx.journal_id || index}>
                      <TableCell className="text-gray-700">
                        {tx.transaction_date_value || "-"}
                      </TableCell>
                      <TableCell className="text-gray-700">
                        {tx.details || "-"}
                      </TableCell>
                      <TableCell
                        className={`font-semibold ${
                          tx.isPositive ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {tx.isPositive ? "+" : "-"}
                        {Math.abs(tx.amount || 0).toLocaleString("he-IL")}
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {tx.fee ? tx.fee.toLocaleString("he-IL") : "-"}
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {tx.currency_code}
                      </TableCell>
                      <TableCell className="text-gray-800 font-medium">
                        {tx.balance?.toLocaleString("he-IL")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
