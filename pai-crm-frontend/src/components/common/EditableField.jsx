import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import CardsService from "@/services/entities/CardsService";

const EditableField = ({
  label,
  value,
  isEditing,
  onChange,
  type,
  options = [],
  cardId,
  entityId,
}) => {
  const [loading, setLoading] = useState(false);

  const fetchBalance = async () => {
    if (!cardId || !entityId) return;
    setLoading(true);
    try {
      const balanceValue = await CardsService.getBalance(entityId, cardId);
      console.log("Fetched balance:", balanceValue);
      onChange(balanceValue.balance); // עכשיו זה מספר אמיתי
    } catch (err) {
      console.error("Failed to fetch balance", err);
    } finally {
      setLoading(false);
    }
  };

  if (type === "balance") {
    const displayValue =
      value !== null && value !== undefined
        ? `₪${Number(value).toFixed(2)}`
        : "הצג יתרה";

    return (
      <div className="flex flex-col gap-1.5" dir="rtl">
        <Label className="text-sm text-gray-500 font-medium">{label}</Label>
        <input
          type="text"
          readOnly
          value={loading ? "טוען..." : displayValue}
          onClick={fetchBalance}
          className="cursor-pointer bg-white border rounded px-2 py-1"
        />
      </div>
    );
  }

  const selectedLabel =
    type === "select"
      ? options.find((opt) => String(opt.value) === String(value))?.label || ""
      : value || "";
  const selectValue = type === "select" ? String(value || "") : value || "";

  return (
    <div className="flex flex-col gap-1.5" dir="rtl">
      <Label className="text-sm text-gray-500 font-medium">{label}</Label>
      {isEditing ? (
        type === "select" ? (
          <Select
            value={selectValue}
            onValueChange={(v) => onChange(v)}
            dir="rtl"
          >
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="בחר..." />
            </SelectTrigger>
            <SelectContent>
              {options.map((opt) => (
                <SelectItem key={opt.value} value={String(opt.value)}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : type === "checkbox" ? (
          <input
            type="checkbox"
            checked={!!value}
            onChange={(e) => onChange(e.target.checked)}
            className="h-5 w-5"
          />
        ) : type === "number" ? (
          <Input
            type="number"
            value={value ?? ""}
            onChange={(e) =>
              onChange(e.target.value === "" ? "" : Number(e.target.value))
            }
            className="bg-white"
          />
        ) : (
          <Input
            type={type}
            value={value ?? ""}
            onChange={(e) => onChange(e.target.value)}
            className="bg-white"
          />
        )
      ) : (
        <p className="font-semibold text-base text-gray-800 h-10 flex items-center px-3 bg-gray-50 rounded-md border border-gray-200">
          {type === "select" ? selectedLabel : value || "-"}
        </p>
      )}
      {/* <p> current value: {value}</p>
      <p>options: {options.map((opt) => opt.label).join(", ")}</p> */}
    </div>
  );
};

export default EditableField;
