import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHead,
  TableRow,
} from "@/components/ui/table";
import { CreditCard, Loader2 } from "lucide-react";
import CardsService from "@/services/entities/CardsService";
import EntityBanner from "@/components/common/EntityBanner";
import CardEditModal from "../cards/CardEditModal";
import CardTransactionsModal from "../cards/CardTransactionsModal";
import CardRow from "../cards/CardRow";

export default function BCardsView({ entity, entityType }) {
  const [bCards, setBCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBCard, setSelectedBCard] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isTransactionsModalOpen, setIsTransactionsModalOpen] = useState(false);

  const fetchBCards = async () => {
    if (!entity?.id_entity) return;
    setLoading(true);
    try {
      const res = await CardsService.getForEntity(entity.id_entity);
      setBCards(res.results || []);
    } catch (err) {
      console.error(err);
      setBCards([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBCards();
  }, [entity?.id_entity]);

  const handleEdit = (bCard) => {
    setSelectedBCard(bCard);
    setIsEditModalOpen(true);
  };

  const handleTransactions = async (bCard) => {
    try {
      setSelectedBCard(bCard);
      setIsTransactionsModalOpen(true);
      await CardsService.getTransactions(bCard.id_card);
    } catch (error) {
      alert("שגיאה בטעינת העסקאות. אנא נסה שוב.");
      console.error("Error fetching card transactions:", error);
    }
  };

  const handleSave = async (cardData) => {
    try {
      if (!window.confirm("האם אתה בטוח שברצונך לערוך פרטי כרטיס זה?")) return;
      if (selectedBCard) {
        await CardsService.update(selectedBCard.id_card, cardData);
      } else {
        await CardsService.create({ ...cardData, id_entity: entity.id_entity });
      }
      setIsEditModalOpen(false);
      fetchBCards();
    } catch (err) {
      alert("שגיאה בעידכון הכרטיס. אנא נסה שוב.");
      console.error(err);
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <EntityBanner entity={entity} entityType={entityType} />
      <Card>
        <CardHeader className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5" /> כרטיסי PAI
          </CardTitle>
        </CardHeader>
        <CardContent>
          {bCards.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              אין כרטיסים זמינים
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>מספר כרטיס</TableHead>
                  <TableHead>סוג כרטיס</TableHead>
                  <TableHead>סטטוס</TableHead>
                  <TableHead>תאריך הנפקה</TableHead>
                  <TableHead>תאריך תפוגה</TableHead>
                  <TableHead>יתרה</TableHead>
                  <TableHead className="text-right">פעולות</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bCards.map((bCard) => (
                  <CardRow
                    key={bCard.id_card}
                    bCard={bCard}
                    onEdit={handleEdit}
                    onTransactions={handleTransactions}
                  />
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <CardEditModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSave}
        bCard={selectedBCard}
        entity={entity}
      />
      <CardTransactionsModal
        isOpen={isTransactionsModalOpen}
        onClose={() => setIsTransactionsModalOpen(false)}
        bCard={selectedBCard}
      />
    </div>
  );
}
