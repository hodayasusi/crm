import React, { useState, useEffect } from "react";
import { TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Edit, Eye } from "lucide-react";
import CardsService from "@/services/entities/CardsService";

const CardRow = React.memo(({ bCard, onEdit, onTransactions }) => {
  const [balance, setBalance] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchBalance = async () => {
      try {
        const res = await CardsService.getBalance(
          bCard.id_entity,
          bCard.id_card
        );
        if (isMounted) setBalance(res.balance);
      } catch (err) {
        console.error("Failed to fetch balance", err);
      }
    };
    fetchBalance();
    return () => (isMounted = false);
  }, [bCard.id_card, bCard.id_entity]);

  return (
    <TableRow>
      <TableCell className="font-medium">{bCard.card_number}</TableCell>
      <TableCell>{bCard.card_type_id_label}</TableCell>
      <TableCell>{bCard.card_status_id_label}</TableCell>
      <TableCell>
        {bCard.establishment_date
          ? new Date(bCard.establishment_date).toLocaleDateString("he-IL")
          : "-"}
      </TableCell>
      <TableCell>{bCard.exp_date ? bCard.exp_date : "-"}</TableCell>
      <TableCell>₪{balance !== null ? balance.toFixed(2) : "-"}</TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(bCard)}
            title="ערוך כרטיס"
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onTransactions(bCard)}
            title="צפה בעסקאות"
          >
            <Eye className="w-4 h-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
});

export default CardRow;
