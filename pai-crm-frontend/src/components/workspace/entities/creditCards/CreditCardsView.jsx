
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, CreditCard, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import CreditCardModal from './CreditCardModal';import CreditCardsService from "@/services/entities/CreditCardsService";

import EntityBanner from '@/components/common/EntityBanner';

const getStatusBadge = (status) => {
    const config = {
        'active': { color: 'bg-green-100 text-green-800', text: 'פעיל' },
        'inactive': { color: 'bg-gray-100 text-gray-800', text: 'לא פעיל' },
        'expired': { color: 'bg-yellow-100 text-yellow-800', text: 'פג תוקף' }
    };
    const statusConfig = config[status] || config.inactive;
    return <Badge className={statusConfig.color}>{statusConfig.text}</Badge>;
};

export default function CreditCardsView({ entity, entityType }) {
    const [creditCards, setCreditCards] = useState([]); // Renamed from 'cards'
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCard, setEditingCard] = useState(null);

    const fetchCards = async () => {
        setLoading(true);
        const { success, results } = await CreditCardsService.getForEntity(entity.id_entity, entityType);
        if (success) {
            setCreditCards(results); // Changed from setCards
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchCards();
    }, [entity.id, entityType]);

    const handleAddNew = () => { // Renamed from handleAdd
        setEditingCard(null);
        setIsModalOpen(true);
    };

    const handleEdit = (card) => {
        setEditingCard(card);
        setIsModalOpen(true);
    };

    const handleDelete = async (cardId) => {
        if (confirm('האם אתה בטוח שברצונך למחוק את הכרטיס?')) {
            await CreditCardsService.delete(cardId);
            fetchCards(); // Refresh list
        }
    };
    
  const handleSave = async (creditCardData) => {
    console.log("Saving credit card data:", creditCardData);

    try {
      if (creditCardData.id && creditCardData.id > 0) {
        // עדכון קיים
        await CreditCardsService.update(creditCardData.id, creditCardData);
      } else {
        // יצירה חדשה
        await CreditCardsService.create(entity.id_entity, creditCardData);
      }

      setIsModalOpen(false);
      fetchCards();
    } catch (error) {
      console.error("Error saving credit card:", error);
    }
  };    

    return (
        <div className="h-full flex flex-col bg-gray-50">
            <EntityBanner entity={entity} entityType={entityType} />
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                            <CreditCard className="w-5 h-5" />
                            כרטיסי אשראי
                        </CardTitle>
                        <Button onClick={handleAddNew} className="gap-2">
                            <Plus className="w-4 h-4" />
                            הוסף כרטיס אשראי
                        </Button>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                             <div className="text-center py-8 flex justify-center items-center">
                                <Loader2 className="w-6 h-6 animate-spin text-gray-500 mr-2" />
                                טוען כרטיסי אשראי...
                            </div>
                        ) : creditCards.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">אין כרטיסי אשראי רשומים.</div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {creditCards.map(card => (
                                    <div key={card.id} className="border rounded-lg p-4 bg-white shadow-sm flex justify-between items-center">
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <h4 className="font-semibold">{card.credit_company} - {card.card_type}</h4>
                                                {getStatusBadge(card.status)}
                                            </div>
                                            <p className="text-lg font-mono">**** **** **** {card.last_4_digits}</p>
                                            <p className="text-sm text-gray-600">תוקף: {card.expiry_date}</p>
                                            <p className="text-sm text-gray-500">שם על הכרטיס: {card.cardholder_name}</p>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(card)}>
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleDelete(card.id)}>
                                                <Trash2 className="w-4 h-4 text-red-500" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <CreditCardModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    card={editingCard}
                    onSave={handleSave}
                    entityId={entity.id}
                    entityType={entityType}
                />
            </div>
        </div>
    );
}
