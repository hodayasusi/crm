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
import CardsService from "@/services/entities/CardsService";

// פונקציית עזר לרינדור סקשן עם כותרת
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
// הגדרת שדות הכרטיס לפי קטגוריות
const CARD_FIELDS = {
  main: [
    {
      key: "name_on_card",
      label: "שם על הכרטיס",
      required: true,
      readonly: false,
    },
    {
      key: "card_number",
      label: "מספר כרטיס",
      required: true,
      readonly: false,
    },
    { key: "ID_owner", label: "מזהה בעל הכרטיס", readonly: false },
    {
      key: "entity_sub_type_id",
      label: "סוג כרטיס",
      type: "select",
      optionKey: "subentityTypeOptions",
      subkey: "12",
      readonly: false,
    },
    {
      key: "ext_card_status_id",
      label: "סטטוס כרטיס",
      type: "select",
      optionKey: "walletstatusOptions",
    },
    { key: "cvv", label: "CVV", readonly: false },
    {
      key: "currency_code",
      label: "מטבע",
      type: "select",
      optionKey: "CurrencyOptions",
      readonly: false,
    },
    {
      key: "ext_brand_id",
      label: "חברת אשראי",
      type: "select",
      optionKey: "creditCompanyOptions",
    },
  ],
  relations: [
    { key: "id_entity", label: "מזהה לקוח/משווק", readonly: true },
    { key: "initiator_id", label: "שם משווק", readonly: true },
  ],
  dates: [
    {
      key: "establishment_date",
      label: "תאריך הקמה",
      type: "date",
      readonly: true,
    },
    { key: "exp_date", label: "תוקף", type: "text", readonly: false },
    {
      key: "exp_date_m",
      label: "תוקף (חודש)",
      type: "number",
      readonly: false,
    },
    { key: "exp_date_y", label: "תוקף (שנה)", type: "number", readonly: false },
  ],

  system: [{ key: "id_ext_card", label: "מזהה כרטיס", readonly: true }],
};

export default function CreditCardModal({
  isOpen,
  onClose,
  onSave,
  bCard,
  entity,
}) {
  const [formData, setFormData] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const isEditing = !!bCard;
  const entityType = "card";
  const { options, loading: optionsLoading } = useOptions();
  const currentDateDotNet = () => {
    const now = new Date();
    const ms = now.getTime(); // מספר מילישניות מאז 1970
    return `/Date(${ms})/`;
  };
  useEffect(() => {
    if (isOpen) {
      const initialData = {
        entity_sub_type_id: 0,
        card_number: "5392130000231837",
        currency_code: "ILS",
        ext_card_status_id: 1,
        ID_owner: "213741572",
        name_on_card: "הודיה חיה סוסי",
        exp_date_m: 4,
        exp_date_y: 2028,
        ext_brand_id: 10033,
        cvv: "715",
        id_ext_card: -1,
        id_entity: 240424,
        establishment_date: currentDateDotNet(),
        initiator_id: 164029,
        exp_date: currentDateDotNet(),
      };

      const data = isEditing ? { ...initialData, ...bCard } : initialData;
      setFormData(data);

      // --- כאן אנחנו טוענים את היתרה --
      if (isEditing && bCard?.id_card && bCard?.id_entity) {
        (async () => {
          try {
            const balanceData = await CardsService.getBalance(
              bCard.id_entity,
              bCard.id_card
            );
            // נניח שהפונקציה מחזירה אובייקט עם { balance, balance_date }
            setFormData((prev) => ({
              ...prev,
              balance: balanceData.balance,
              balance_date: balanceData.balance_date,
            }));
          } catch (err) {
            console.error("Failed to fetch balance", err);
          }
        })();
      }
    }
  }, [isOpen, bCard, isEditing]);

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
            options={options} // אם יש לך options ל-select
            onChange={handleInputChange}
            entityType="card"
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
      <DialogContent dir="rtl" className="max-w-4xl p-6">
        <div className="flex flex-col h-[80vh]">
          <DialogHeader className="flex justify-between items-center border-b pb-2">
            <DialogTitle>
              {entity?.display_name
                ? `כרטיס של ${entity.display_name}`
                : "כרטיס ערוך"}
            </DialogTitle>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {renderFieldGroup(CARD_FIELDS.main, "פרטי כרטיס")}
            {renderFieldGroup(CARD_FIELDS.relations, "קשרים")}
            {renderFieldGroup(CARD_FIELDS.dates, "תאריכים")}
            {renderFieldGroup(CARD_FIELDS.system, "נתוני מערכת")}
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
