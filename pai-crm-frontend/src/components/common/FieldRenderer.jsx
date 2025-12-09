import {
  formatDate,
  formatDateForInput,
  getBooleanText,
} from "@/lib/utils";
import EditableField from "../common/EditableField";
import React, { useCallback } from "react";
import { useMemo } from "react";
export const FieldRenderer = React.memo(
  ({ field, formData, isEditing, options, onChange }) => {
    const { key, label, type = "text", optionKey, readonly, subkey,isnew } = field;
   // readonly מחושב מחדש לפי התנאי שלך
    const effectiveReadonly = key === "login_ivr_password" && isnew
      ? false
      : readonly;

    // פונקציה שמחזירה label לתצוגה ואופציות לעריכה לפי subkey
    function getDisplayAndEditOptions(opts, value, subkey) {
      if (!opts || !opts.length) return { displayLabel: "-", editOptions: [] };

      // מצב תצוגה
      const selected = opts.find(
        (o) =>
          String(o.value) === String(value) &&
          (!subkey || String(o.subkey) === String(subkey))
      );
      const displayLabel = selected ? selected.value : value || "-";
      //console.log("option:", options);
      // מצב עריכה
      const editOptions = subkey
        ? opts.filter((o) => String(o.subkey) === subkey)
        : opts;

      return { displayLabel, editOptions };
    }

    // חישוב display + options מסוננים
    const { displayLabel, editOptions } = useMemo(() => {
      const value = formData[key];
      const opts = optionKey ? options[optionKey] || [] : [];
      return getDisplayAndEditOptions(opts, value, subkey);
    }, [formData, key, optionKey, options, subkey]);

    const getValue = useCallback(() => {
      const value = formData[key];
    
      if (effectiveReadonly || !isEditing) {
        if (type === "boolean") return getBooleanText(value);
        if (type === "date") return formatDate(value);
        if (type === "number") {
          console.log("value", value);
          return value;
        }
        if (type === "text") return String(value || "");

        if (type === "select" && optionKey) {
          return displayLabel;
        }
        return value || "";
      }
      if (type === "boolean") return getBooleanText(value);
      if (type == "checkbox") return value;
      if (type === "date") return formatDateForInput(value);
      if (type === "select") return String(value || "");
      if (type === "text") return String(value || "");
      if (type === "number") {
        console.log("value", value);
        return value;
      }
      return value || "";
    }, [formData, key, type, optionKey, effectiveReadonly, isEditing, displayLabel]);

    const handleChange = useCallback(
      (val) => {
        if (type === "select" && optionKey) {
          const selected = editOptions.find(
            (o) => String(o.value) === String(val)
          );
          onChange(key, selected ? selected.value : val);
        } else {
          onChange(key, val);
        }
      },
      [key, type, optionKey, onChange, editOptions]
    );

    return (
      <EditableField
        label={label}
        value={getValue()}
        isEditing={!effectiveReadonly && isEditing}
        onChange={handleChange}
        type={key === "balance" ? "balance" : type} // type מיוחד ליתרה
        options={type === "select" ? editOptions : undefined}
        cardId={formData?.id_card}
        entityId={formData?.id_entity}
      />
    );
  }
);
