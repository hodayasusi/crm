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
import BankAccountsService from "@/services/entities/BankAccountsService";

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

const BANK_ACCOUNT_FIELDS = {
  main: [
    { key: "bank_country_code", label: "קוד מדינה", type: "select", optionKey: "CountryOptions", required: true },
    { key: "bank_num", label: "שם בנק", type: "select", optionKey: "BankOptions", required: true },
    { key: "bank_branch_num", label: "מספר סניף", type: "text" },
    { key: "bank_acount_number", label: "מספר חשבון", type: "text", required: true },
    { key: "account_holder_name", label: "שם בעל החשבון", type: "text", required: true },
    { key: "currency_code", label: "מטבע", type: "select", optionKey: "CurrencyOptions" },
    { key: "entity_status_id", label: "סטטוס", type: "select", optionKey: "BankStatusOptions" },
  ],
};

export default function BankAccountModal({
  isOpen,
  onClose,
  account,
  onSave,
  entityId,
  entityType,
}) {
  const [formData, setFormData] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const isEditing = !!account;
  const { options, loading: optionsLoading } = useOptions();

  useEffect(() => {
    if (isOpen) {
      const initialData = {
        bank_code: '',
        bank_name: '',
        branch_code: '',
        branch_name: '',
        account_number: '',
        account_type: 'current',
        account_holder_name: '',
        currency: 'ILS',
        status: 'active',
        is_primary: false,
      };
      setFormData(isEditing ? { ...initialData, ...account } : initialData);
    }
  }, [isOpen, account, isEditing]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const dataToSave = { ...formData, entity_id: entityId, entity_type: entityType };
      if (isEditing) {
        await BankAccountsService.update(account.id, dataToSave);
      } else {
        await BankAccountsService.create(dataToSave);
      }
      onSave();
      onClose();
    } catch (error) {
      console.error("Error saving bank account:", error);
      alert("שגיאה בשמירת החשבון");
    } finally {
      setIsSaving(false);
    }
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
            entityType="bank_account"
          />
        ))}
      </Section>
    ),
    [formData, options]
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
                ? `עריכת חשבון בנק (${account?.bank_name || ""})`
                : `הוספת חשבון בנק חדש`}
            </DialogTitle>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {renderFieldGroup(BANK_ACCOUNT_FIELDS.main, "פרטי חשבון")}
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
