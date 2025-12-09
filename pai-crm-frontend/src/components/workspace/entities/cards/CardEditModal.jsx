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
    { key: "card_number", label: "מספר כרטיס", required: true, readonly: true },
    {
      key: "card_type_id",
      label: "סוג כרטיס",
      type: "select",
      optionKey: "subentityTypeOptions",
      subkey: "5",
      readonly: true,
    },
    {
      key: "card_status_id",
      label: "סטטוס כרטיס",
      type: "select",
      optionKey: "cardStatusOptions",
      subkey: "5",
    },
    { key: "public_token", label: "טוקן ציבורי", readonly: true },
    { key: "cvv", label: "CVV", readonly: true },
    { key: "currency_code", label: "מטבע", readonly: true },
    { key: "balance", label: "יתרה", type: "button", readonly: true },
    { key: "balance_date", label: "תאריך יתרה", type: "date", readonly: true },
    { key: "login_ivr_password", label: "סיסמת IVR", readonly: true },
    { key: "default_program_id", label: "תכנית מחירים", type:"select",optionKey:"ProgramOptions"},
    { key: "is_default", label: "ברירת מחדל", type: "checkbox" },
  ],
  relations: [
    { key: "relationship_type_id_label", label: "סוג קשר", readonly: true },
    {
      key: "relationships_status_id_label",
      label: "סטטוס קשר",
      readonly: true,
    },
    { key: "id_entity", label: "מזהה לקוח/משווק", readonly: true },
    { key: "id_agent_label", label: "שם משווק", readonly: true },
  ],
  dates: [
    {
      key: "establishment_date",
      label: "תאריך הזמנה",
      type: "date",
      readonly: true,
    },
    { key: "open_date", label: "תאריך הפקה", type: "date", readonly: true },
    { key: "exp_date", label: "תוקף", type: "exp", readonly: true },
    { key: "close_date", label: "תאריך סגירה", type: "date" },
  ],
  system: [
    { key: "numerator", label: "נומראטור", readonly: true },
    { key: "id_card", label: "מזהה כרטיס", readonly: true },
  ],
};

export default function CardEditModal({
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

  useEffect(() => {
    if (isOpen) {
      const initialData = {
        card_number: "",
        card_type: "",
        status: "",
        balance: 0,
        balance_date: "",
        establishment_date: "",
        exp_date: "",
        id_agent_label: "",
        relationship_type_id_label: "",
        relationships_status_id_label: "",
        public_token: "",
        cvv: "",
        default_program_id_label: "",
        login_ivr_password: "",
        close_date: "",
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
              {entity?.display_name ? `כרטיס של ${entity.display_name}` : "כרטיס ערוך"}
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
