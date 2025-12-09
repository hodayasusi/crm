import React, { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Phone, Mail, MapPin } from "lucide-react";
import ContactSection from "./ContactSection";
import ContactModal from "../contacts/ContactModal";
import EntityBanner from "@/components/common/EntityBanner";
import CommunicationsService from "@/services/entities/CommunicationsService";

export default function CommunicationsView({ entity, entityType }) {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [modalType, setModalType] = useState("address");

  const fetchContacts = useCallback(async () => {
    if (!entity?.id_entity || !entityType) return;
    setLoading(true);
    try {
      const response = await CommunicationsService.getForEntity(entity.id_entity);
      if (response.success && response.result?.result) {
        const {
          AddressList = [],
          EmailList = [],
          TelephoneList = [],
        } = response.result.result;

        setContacts([
          ...AddressList.map((addr) => ({
            ...addr,
            type: "address",
            value: addr.address,
          })),
          ...EmailList.map((email) => ({
            ...email,
            type: "email",
            value: email.email,
          })),
          ...TelephoneList.map((phone) => ({
            ...phone,
            type: "phone",
            value: phone.telephone,
          })),
        ]);
      }
    } catch (err) {
      console.error("Error fetching contacts:", err);
    } finally {
      setLoading(false);
    }
  }, [entity?.id_entity, entityType]);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const handleAdd = (type) => {
    setModalType(type);
    setSelectedContact(null);
    setIsModalOpen(true);
  };

  const handleEdit = (contact) => {
    setModalType(contact.type);
    setSelectedContact(contact);
    setIsModalOpen(true);
  };

  const handleDelete = async (contact) => {
    if (!window.confirm("האם אתה בטוח שברצונך למחוק פרט קשר זה?")) return;

    try {
      const result = await CommunicationsService.delete(
        contact.type,
        contact.id_communication
      );

      // You could show a success toast here if you want
      //console.log("Deleted successfully:", result);
      fetchContacts(); // refresh the list
    } catch (error) {
      // error could be network error or backend 500
      console.error("Error deleting contact:", error);

      // Show a user-friendly error
      alert("מחיקה נכשלה: אנא נסה שוב מאוחר יותר");
    }
  };

  const handleSetPrimary = async (contact) => {
    try {
      await CommunicationsService.setPrimaryContact(
        contact.id_communication,
        entity.id_entity,
        contact.type
      );
      fetchContacts();
    } catch (error) {
      console.error("Error setting primary contact:", error);
    }
  };

  const handleSave = async (contactData) => {
    //console.log("Saving contact data:", contactData);

    try {
      if (contactData.id_communication && contactData.id_communication > 0) {
        // עדכון קיים
        await CommunicationsService.update(
          contactData.id_communication,
          contactData,
          contactData.modal_type
        );
      } else {
        // יצירה חדשה
        await CommunicationsService.create(
          entity.id_entity, // entityId
          contactData, // data
          contactData.modal_type // type
        );
      }

      setIsModalOpen(false);
      fetchContacts();
    } catch (error) {
      console.error("Error saving contact:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">טוען פרטי קשר...</p>
        </div>
      </div>
    );
  }

  const contactTypes = {
    address: contacts.filter((c) => c.type === "address"),
    phone: contacts.filter((c) => c.type === "phone"),
    email: contacts.filter((c) => c.type === "email"),
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <EntityBanner entity={entity} entityType={entityType} />
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              תקשורת
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <ContactSection
              title="כתובות"
              icon={MapPin}
              contacts={contactTypes.address}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onSetPrimary={handleSetPrimary}
              type="address"
            />
            <ContactSection
              title="טלפונים"
              icon={Phone}
              contacts={contactTypes.phone}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onSetPrimary={handleSetPrimary}
              type="phone"
            />
            <ContactSection
              title="דואר אלקטרוני"
              icon={Mail}
              contacts={contactTypes.email}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onSetPrimary={handleSetPrimary}
              type="email"
            />
          </CardContent>
        </Card>

        <ContactModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
          contact={selectedContact}
          entity={{ id: entity?.id_entity, entityType }}
          type={modalType}
        />
      </div>
    </div>
  );
}
