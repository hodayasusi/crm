import React, { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { FieldRenderer } from "@/components/common/FieldRenderer";
import { useOptions } from "@/lib/utils";

const Section = React.memo(({ title, children }) => (
  <section>
    <h2 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4">
      {title}
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {children}
    </div>
  </section>
));

const WALLET_FIELDS = {
  main: [
    { key: "wallet_name", label: "שם ארנק", type: "text" },
    { key: "wallet_number", label: "מספר ארנק", type: "text", readonly: true },
    {
      key: "currency_code",
      label: "מטבע",
      type: "select",
      optionKey: "CurrencyOptions",
    },
    {
      key: "wallet_status_id",
      label: "סטטוס",
      type: "select",
      optionKey: "walletstatusOptions",
    },
    {
      key: "sub_type_id",
      label: "סוג ארנק",
      type: "select",
      optionKey: "walletsubentityTypeOptions",
    },
    { key: "max_credit", label: "אשראי", type: "number" },
    { key: "balance", label: "יתרה נוכחית", type: "number", readonly: true },
    {
      key: "balance_open",
      label: "יתרת פתיחה",
      type: "balance",
      readonly: true,
    },
    {
      key: "balance_open_date",
      label: "תאריך יתרת פתיחה",
      type: "date",
      readonly: true,
    },
    {
      key: "balance_temp",
      label: "יתרה זמנית",
      type: "balance",
      readonly: true,
    },
    {
      key: "balance_temp_date",
      label: "תאריך יתרה זמנית",
      type: "date",
      readonly: true,
    },
    { key: "note", label: "הערה", type: "text", readonly: true },
  ],
  relations: [
    {
      key: "default_program_id",
      label: "תוכנית מחירים",
      type: "select",
      optionKey: "ProgramOptions",
    },
    { key: "id_agent_label", label: "שם משווק", type: "text", readonly: true },
    {
      key: "wallet_balance_group_id_label",
      label: "קבוצה מאזנית",
      type: "text",
      readonly: true,
    },
    {
      key: "wallet_balance_sub_group_id_label",
      label: "קבוצה מאזנית משנית",
      type: "text",
      readonly: true,
    },
  ],
  dates: [
    { key: "open_date", label: "תאריך פתיחה", type: "date", readonly: true },
    { key: "close_date", label: "תאריך סגירה", type: "date" },
    {
      key: "date_modified",
      label: "עדכון אחרון",
      type: "date",
      readonly: true,
    },
  ],
  system: [
    { key: "id_wallet", label: "מזהה ארנק", type: "text", readonly: true },
    {
      key: "login_ivr_password",
      label: "סיסמת IVR",
      type: "text",
      readonly: true,
      isnew: true,
    },
    { key: "is_default", label: "ברירת מחדל", type: "checkbox" },
    { key: "is_locked", label: "נעול", type: "checkbox" },
  ],
};

export default function WalletEditModal({
  isOpen,
  onClose,
  onSave,
  wallet,
  entity,
}) {
  const [formData, setFormData] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const isEditing = !!wallet;
  const entityType = "wallet";
  const { options, loading: optionsLoading } = useOptions();

  useEffect(() => {
    if (isOpen) {
      const initialData = {};
      const data = isEditing ? { ...initialData, ...wallet } : initialData;
      setFormData(data);
    }
  }, [isOpen, wallet, isEditing]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    await onSave(formData);
    setIsSaving(false);
  };

  const renderFieldGroup = useCallback(
    (fields, title) => (
      <Section title={title}>
        {fields.map((field) => (
          <FieldRenderer
            key={field.key}
            field={field}
            formData={formData}
            isEditing
            options={options}
            onChange={handleInputChange}
            entityType="wallet"
          />
        ))}
      </Section>
    ),
    [formData, options, handleInputChange, entityType, isEditing]
  );

  if (optionsLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent dir="rtl" className="max-w-5xl p-6">
        <div className="flex flex-col h-[80vh]">
          <DialogHeader className="flex justify-between items-center border-b pb-2">
            <DialogTitle>
              {isEditing
                ? `עריכת ארנק (${wallet?.wallet_name || ""})`
                : `הוספת ארנק חדש ל${entity?.display_name || ""}`}
            </DialogTitle>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {renderFieldGroup(WALLET_FIELDS.main, "פרטי ארנק")}
            {renderFieldGroup(WALLET_FIELDS.relations, "קשרים")}
            {renderFieldGroup(WALLET_FIELDS.dates, "תאריכים")}
            {renderFieldGroup(WALLET_FIELDS.system, "נתוני מערכת")}
          </div>

          <DialogFooter className="flex justify-end border-t pt-2">
            <DialogClose asChild>
              <Button variant="outline">ביטול</Button>
            </DialogClose>
            <Button onClick={handleSubmit} disabled={isSaving}>
              {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              שמור
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
