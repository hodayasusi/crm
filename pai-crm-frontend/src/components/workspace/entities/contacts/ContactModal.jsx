import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import {
  validateRequired,
  validateEmail,
  validatePhone,
} from "@/lib/validators";
import { useOptions } from "@/lib/utils"; // your existing hook
import EditableField from "@/components/common/EditableField";

export default function ContactModal({
  isOpen,
  onClose,
  onSave,
  contact,
  entity,
  type,
}) {
  const [formData, setFormData] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const isEditing = !!contact;
  const { options, loading: optionsLoading } = useOptions();

  useEffect(() => {
    if (!isOpen || !entity) return;

    setErrors({});

    // Default fields for a new contact
    const defaults = {
      modal_type: type,
      entity_id: entity.id,
      entity_type: entity.entityType,
    };
    //console.log("ContactModal - initializing formData with:", contact);
    // Merge defaults with existing contact data if editing
    setFormData(contact ? { ...defaults, ...contact } : defaults);
  }, [isOpen, contact, entity, type]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!entity?.id) {
      newErrors.general = "שגיאה: לא נמצא מזהה יישות";
      setErrors(newErrors);
      return false;
    }

    if (type === "address" && !validateRequired(formData.address))
      newErrors.address = "שדה כתובת הוא חובה.";
    if (type === "address" && !validateRequired(formData.city))
      newErrors.city = "שדה עיר הוא חובה.";

    if (type === "phone" && !validateRequired(formData.value)) {
      newErrors.value = "שדה טלפון הוא חובה.";
    } else if (type === "phone" && !validatePhone(formData.value)) {
      newErrors.value = "טלפון נייד חייב להתחיל ב-05 ולהכיל 10 ספרות.";
    }

    if (type === "email" && !validateRequired(formData.value)) {
      newErrors.value = "שדה דואר אלקטרוני הוא חובה.";
    } else if (type === "email" && !validateEmail(formData.value)) {
      newErrors.value = "נא להזין כתובת מייל תקינה.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSaving(true);
    try {
      const normalized = {
        ...formData,
        // שימי value עבור address כדי להתאים ל-Strapi
        ...(type === "address" ? { value: formData.address } : {}),
      };
      //console.log("Saving contact data:", normalized);
      await onSave(normalized);
    } catch (error) {
      console.error("Error saving contact:", error);
      setErrors({ general: "שגיאה בשמירה. נסה שוב." });
    } finally {
      setIsSaving(false);
    }
  };

  const getTitle = () => {
    const action = isEditing ? "עריכת" : "הוספת";
    switch (type) {
      case "address":
        return `${action} כתובת`;
      case "phone":
        return `${action} טלפון`;
      case "email":
        return `${action} דואר אלקטרוני`;
      default:
        return "ניהול פרטי קשר";
    }
  };

  if (!entity) {
    return null;
  }
  const getFilteredOptions = (type, allOptions) => {
    if (!allOptions) return [];

    switch (type) {
      case "phone":
        return allOptions.filter((opt) =>
          ["1", "2", "3", "4"].includes(opt.value)
        );
      case "address":
        return allOptions.filter((opt) => ["5", "6"].includes(opt.value));
      case "email":
        return allOptions.filter((opt) => ["7", "8", "9"].includes(opt.value));
      default:
        return [];
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent dir="rtl">
        <DialogHeader>
          <DialogTitle>{getTitle()}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          {errors.general && (
            <div className="bg-red-50 border border-red-200 rounded-md p-3">
              <p className="text-red-700 text-sm">{errors.general}</p>
            </div>
          )}

          {type === "address" && (
            <>
              <div>
                <Label htmlFor="address">כתובת</Label>
                <Input
                  id="address"
                  value={formData.address || ""}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                />
                {errors.address && (
                  <p className="text-red-500 text-xs mt-1">{errors.address}</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">עיר</Label>
                  <Input
                    id="city"
                    value={formData.city || ""}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                  />
                  {errors.city && (
                    <p className="text-red-500 text-xs mt-1">{errors.city}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="zip_code">מיקוד</Label>
                  <Input
                    id="zip_code"
                    value={formData.zip_code || ""}
                    onChange={(e) =>
                      handleInputChange("zip_code", e.target.value)
                    }
                  />
                </div>
              </div>
            </>
          )}

          {type === "phone" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="country">מדינה</Label>
                <EditableField
                  value={formData.country_id || ""}
                  isEditing={true}
                  onChange={(val) => handleInputChange("country_id", val)}
                  type="select"
                  options={options.CountryOptions || []} // מתוך useOptions
                />
              </div>
              <div>
                <Label htmlFor="value">מספר טלפון</Label>
                <Input
                  id="value"
                  value={formData.value || ""}
                  onChange={(e) => handleInputChange("value", e.target.value)}
                />
                {errors.value && (
                  <p className="text-red-500 text-xs mt-1">{errors.value}</p>
                )}
              </div>
            </div>
          )}

          {type === "email" && (
            <div>
              <Label htmlFor="value">כתובת דוא"ל</Label>
              <Input
                id="value"
                type="email"
                value={formData.value || ""}
                onChange={(e) => handleInputChange("value", e.target.value)}
              />
              {errors.value && (
                <p className="text-red-500 text-xs mt-1">{errors.value}</p>
              )}
            </div>
          )}
          <div>
            <Label htmlFor="date_modified"> תאריך שינוי אחרון</Label>
            <Input
              id="date_modified"
              value={formData.date_modified || ""}
              disabled={true}
            />
            {errors.date_modified && (
              <p className="text-red-500 text-xs mt-1">
                {errors.date_modified}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <input
              id="is_default"
              type="checkbox"
              checked={formData.is_default || false}
              onChange={(e) =>
                handleInputChange("is_default", e.target.checked)
              }
              className="w-4 h-4"
            />
            <Label htmlFor="is_default">ראשי?</Label>
          </div>

          <div>
            <Label htmlFor="type">סוג</Label>
            <EditableField
              value={formData.type_id || ""}
              isEditing={true}
              onChange={(val) => handleInputChange("type_id", val)}
              type="select"
              options={getFilteredOptions(
                type,
                options.Communication_TypesOptions
              )}
            />
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                ביטול
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isSaving}>
              {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              שמור
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
