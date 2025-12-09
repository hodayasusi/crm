import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Printer, Edit, Save, X, Loader2 } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import EntityBanner from "@/components/common/EntityBanner";
import EntitiesService from "@/services/entities/EntitiesService";
import {
  useOptions,

} from "@/lib/utils";
import { FieldRenderer } from "@/components/common/FieldRenderer";
// Constants moved outside component to prevent re-creation
const FIELD_CONFIGS = {
  customer: {
    personalFields: [
      { key: "private_name", label: "שם פרטי *", required: true },
      { key: "family_name", label: "שם משפחה *", required: true },
      { key: "display_name", label: "שם להצגה", readonly: true },
      {
        key: "gender_id",
        label: "מגדר",
        type: "select",
        optionKey: "genderOptions",
      },
      { key: "birth_date", label: "תאריך לידה", type: "date" },
      {
        key: "ID_type_id",
        label: "סוג מזהה",
        type: "select",
        optionKey: "idTypeOptions",
      },
      { key: "ID_number", label: "מספר מזהה" },
      { key: "ID_issue_date", label: "תאריך הנפקה", type: "date" },
      { key: "ID_exp_date", label: "תאריך פקיעת תוקף", type: "date" },
      {
        key: "ID_number_country_code",
        label: "מדינה",
        type: "select",
        optionKey: "CountryOptions",
      },
    ],
    contactFields: [
      { key: "phone", label: "טלפון" },
      { key: "email", label: "אימייל", type: "email" },
      { key: "address", label: "כתובת" },
    ],
    accountFields: [
      {
        key: "entity_status_id",
        label: "סטטוס",
        type: "select",
        optionKey: "statusOptions",
        subkey: "4"
      },
      {
        key: "entity_sub_type_id",
        label: "סוג לקוח",
        type: "select",
        optionKey: "subentityTypeOptions",
        subkey:"4"
      },
      {
        key: "entity_class_id",
        label: "מעמד לקוח",
        type: "select",
        optionKey: "customerTypeOptions",
      },
      {
        key: "position_type_id",
        label: "סיווג",
        type: "select",
        optionKey: "PositionTypeOptions",
      },
      { key: "id_agent_label", label: "שם משווק", readonly: true },
      { key: "id_user_label", label: "שם מזהה" },
      { key: "default_program_id_label", label: "תכנית שיווק" },
    ],
  },
  agent: {
    personalFields: [
      { key: "private_name", label: "שם פרטי *", required: true },
      { key: "family_name", label: "שם משפחה *", required: true },
      { key: "display_name", label: "שם להצגה", readonly: true },
      { key: "branch_num", label: "מספר סניף" },
      {
        key: "gender_id",
        label: "מגדר",
        type: "select",
        optionKey: "genderOptions",
      },
      {
        key: "ID_type_id",
        label: "סוג מזהה",
        type: "select",
        optionKey: "idTypeOptions",
      },
      { key: "ID_number", label: "מספר מזהה" },
      { key: "ID_issue_date", label: "תאריך הנפקה", type: "date" },
      { key: "ID_exp_date", label: "תאריך פקיעת תוקף", type: "date" },
      {
        key: "ID_number_country_code",
        label: "מדינה",
        type: "select",
        optionKey: "CountryOptions",
      },
    ],
    contactFields: [
      { key: "phone", label: "טלפון" },
      { key: "email", label: "אימייל", type: "email" },
    ],
    accountFields: [
      {
        key: "entity_status_id",
        label: "סטטוס",
        type: "select",
        optionKey: "statusOptions",
      },
      {
        key: "entity_sub_type_id",
        label: "סוג משווק",
        type: "select",
        optionKey: "entityTypeOptions",
      },
      { key: "entity_class_id", label: "מעמד משווק" },
      {
        key: "position_type_id",
        label: "סיווג",
        type: "select",
        optionKey: "PositionTypeOptions",
      },
      { key: "id_agent_label", label: "שם משווק", readonly: true },
      { key: "id_user_label", label: "שם מזהה" },
      { key: "default_program_id_label", label: "תכנית שיווק" },
    ],
  },
};

const SYSTEM_FIELDS = [
  { key: "login_user_name", label: "שם משתמש" },
  { key: "is_locked", label: "נעול", type: "boolean", readonly: true },
  { key: "risk", label: "רמת סיכון", type: "number" },
  { key: "open_date", label: "תאריך פתיחה", type: "date" },
  { key: "close_date", label: "תאריך סגירה", type: "date", readonly: true },
  {
    key: "date_modified",
    label: "תאריך עדכון אחרון",
    type: "date",
    readonly: true,
  },
  {
    key: "is_loaded_files",
    label: "מסמכים הועלו",
    type: "boolean",
    readonly: true,
  },
  { key: "last_editor", label: "עורך אחרון", readonly: true },
  { key: "notes", label: "הערות" },
];

// Memoized components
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





export default function WorkspaceView({ entity, entityType, onEntityUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({});

  const { options, loading: optionsLoading } = useOptions();
  const isAgent = entityType === "agent";
  const fieldConfig = useMemo(
    () => FIELD_CONFIGS[entityType] || FIELD_CONFIGS.customer,
    [entityType]
  );

  // Reset form data when entity changes
  useEffect(() => {
    if (entity) {
      setFormData(entity);
      setIsEditing(false);
      setError("");
      setSuccess("");
    }
  }, [entity]);

  // Optimized field change handler
  const handleFieldChange = useCallback((field, value) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };

      // Auto-update display name
      if (field === "private_name" || field === "family_name") {
        const firstName = field === "private_name" ? value : prev.private_name;
        const lastName = field === "family_name" ? value : prev.family_name;
        updated.display_name = `${firstName || ""} ${lastName || ""}`.trim();
      }

      return updated;
    });
  }, []);

  // Optimized save handler
  const handleSave = useCallback(async () => {
    if (!formData.private_name || !formData.family_name) {
      setError("שם פרטי ושם משפחה הם שדות חובה");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const updated = await EntitiesService.update(
        entity.id_entity,
        formData
      );
      if (updated.success) {
        setFormData(updated.entity);
        setIsEditing(false);
        setSuccess("הפרטים עודכנו בהצלחה!");
        setTimeout(() => setSuccess(""), 3000);

        if (onEntityUpdate && typeof onEntityUpdate === "function") {
          onEntityUpdate(updated.entity);
        }
      } else {
        throw new Error("Failed to update");
      }
    } catch (err) {
      setError("שגיאה בעדכון הפרטים.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [formData, entityType, entity?.id, onEntityUpdate]);

  const handleCancel = useCallback(() => {
    setFormData(entity || {});
    setIsEditing(false);
    setError("");
    setSuccess("");
  }, [entity]);

  // Render field groups
  const renderFieldGroup = useCallback(
    (fields, title) => (
      <Section title={title}>
        {fields.map((field) => (
          <FieldRenderer
            key={field.key}
            field={field}
            formData={formData}
            isEditing={isEditing}
            options={options}
            onChange={handleFieldChange}
            entityType={entityType}
          />
        ))}
      </Section>
    ),
    [formData, isEditing, options, handleFieldChange, entityType]
  );

  if (optionsLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <EntityBanner entity={entity} entityType={entityType} />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="space-y-4 sm:space-y-6">
          <header className="flex justify-end items-center gap-2">
            {!isEditing ? (
              <>
                <Button
                  variant="default"
                  className="flex items-center gap-2"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit className="w-4 h-4" /> עריכה
                </Button>
                <Button
                  variant="outline"
                  className="flex items-center gap-2"
                  onClick={() => window.print()}
                >
                  <Printer className="w-4 h-4" /> הדפסה
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="default"
                  className="flex items-center gap-2"
                  onClick={handleSave}
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  שמור
                </Button>
                <Button
                  variant="outline"
                  onClick={handleCancel}
                  disabled={loading}
                >
                  <X className="w-4 h-4" /> ביטול
                </Button>
              </>
            )}
          </header>

          <Card className="border-gray-200 shadow-lg bg-white rounded-2xl overflow-hidden">
            <CardContent className="p-4 sm:p-6 space-y-6 sm:space-y-8">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {success && (
                <Alert className="bg-green-50 border-green-200 text-green-800">
                  <AlertDescription>{success}</AlertDescription>
                </Alert>
              )}

              {renderFieldGroup(fieldConfig.personalFields, "פרטים אישיים")}
              {renderFieldGroup(
                fieldConfig.accountFields,
                isAgent ? "שיווק וסיווג" : "פרטי חשבון"
              )}
              {renderFieldGroup(SYSTEM_FIELDS, "נתוני מערכת")}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
