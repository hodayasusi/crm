import React, { useState } from "react";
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
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown, Star, Edit, Trash2, Plus } from "lucide-react";

const ContactSection = ({
  title,
  icon: Icon,
  contacts,
  onAdd,
  onEdit,
  onDelete,
  onSetPrimary,
  type,
}) => {
  const [isOpen, setIsOpen] = useState(true);

  const renderHeaders = () => {
    const headers = [];

    if (type === "address") {
      headers.push("כתובת", "עיר", "מיקוד", "מדינה");
    } else if (type === "phone") {
      headers.push("טלפון", "קידומת");
    } else if (type === "email") {
      headers.push("דואר אלקטרוני");
    }

    headers.push("סוג", "תאריך שינוי", "ראשי?", "פעולות");
    return headers.map((h) => (
      <TableHead key={h} className="text-right font-semibold px-4 py-3">
        {h}
      </TableHead>
    ));
  };

  const renderRow = (contact) => (
    <TableRow
      key={contact.id_communication}
      className="transition-colors even:bg-gray-50 hover:bg-gray-100"
    >
      <TableCell className="font-medium text-gray-900 px-4 py-3">
        {contact.value || "-"}
      </TableCell>

      {type === "address" && (
        <>
          <TableCell className="px-4 py-3 text-gray-700">
            {contact.city || "-"}
          </TableCell>
          <TableCell className="px-4 py-3">
            <Badge
              variant="outline"
              className={
                contact.zip_code
                  ? "border-blue-200 text-blue-700 bg-blue-50"
                  : "border-gray-200 text-gray-500"
              }
            >
              {contact.zip_code || "ללא מיקוד"}
            </Badge>
          </TableCell>
          <TableCell className="px-4 py-3 text-gray-700">
            {contact.country_code_label || contact.country_code || "-"}
          </TableCell>
        </>
      )}

      {type === "phone" && (
        <TableCell className="px-4 py-3 text-gray-700">
          {contact.country_code_label || contact.country_code || "-"}
        </TableCell>
      )}

      <TableCell className="px-4 py-3">
        <Badge
          variant="secondary"
          className="bg-gray-100 text-gray-700 px-2 py-1"
        >
          {contact.type_id_label || contact.type_id || "-"}
        </Badge>
      </TableCell>

      <TableCell className="px-4 py-3 text-sm text-gray-600">
        {contact.date_modified
          ? new Date(contact.date_modified).toLocaleDateString("he-IL")
          : "חדש"}
      </TableCell>

      <TableCell className="px-4 py-3">
        <Badge
          className={
            contact.is_default
              ? "bg-green-100 text-green-800 border-green-200"
              : "bg-gray-100 text-gray-600 border-gray-200"
          }
        >
          <div className="flex items-center gap-1">
            {contact.is_default && <Star className="w-3 h-3 fill-current" />}
            {contact.is_default ? "ראשי" : "משני"}
          </div>
        </Badge>
      </TableCell>

      <TableCell className="px-4 py-3">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onSetPrimary(contact)}
            className={
              contact.is_default
                ? "text-yellow-500 hover:text-yellow-600"
                : "text-gray-400 hover:text-yellow-500"
            }
            title={contact.is_default ? "כבר ראשי" : "הגדר כראשי"}
          >
            <Star className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(contact)}
            className="text-blue-500 hover:text-blue-600"
            title="ערוך"
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(contact)}
            className="text-red-500 hover:text-red-600"
            title="מחק"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger asChild>
        <Button variant="ghost" className="w-full justify-between p-0 h-auto">
          <div className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium">
            <Icon className="w-4 h-4" />
            {title}
          </div>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </Button>
      </CollapsibleTrigger>

      <CollapsibleContent className="mt-4">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-semibold">{title}</h4>
            <Button
              onClick={() =>
                onAdd(
                  type
                )
              }
              variant="outline"
              size="sm"
              className="gap-1"
            >
              <Plus className="w-3 h-3" />
              הוסף
            </Button>
          </div>

          {contacts.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              אין {title.toLowerCase()} רשומים
            </p>
          ) : (
            <Table className="border rounded-lg overflow-hidden">
              <TableHeader>
                <TableRow className="bg-gray-100 text-gray-700">
                  {renderHeaders()}
                </TableRow>
              </TableHeader>
              <TableBody>{contacts.map(renderRow)}</TableBody>
            </Table>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

export default ContactSection;
