import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  User,
  Building,
  CreditCard,
  Phone,
  Mail,
  CalendarDays,
  AlertTriangle,
  Lock
} from 'lucide-react';
import { format, isValid } from 'date-fns';

const formatDate = (dateString) => {
  if (!dateString) return 'לא ידוע';
  try {
    const date = new Date(dateString);
    return isValid(date) ? format(date, 'dd/MM/yyyy') : dateString;
  } catch {
    return dateString;
  }
};

export default function EntityCard({ entity, entityType, statusConfig, onSelect, openInNewPage = false }) {
  const isAgent = entityType === 'agent';

  const handleSelect = () => {
    if (onSelect) onSelect(entity);
  };

  return (
    <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer border-gray-200">
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isAgent ? 'bg-purple-100' : 'bg-blue-100'}`}>
              {isAgent ? (
                <Building className="w-5 h-5 text-purple-600" />
              ) : (
                <User className="w-5 h-5 text-blue-600" />
              )}
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-base">
                {entity.display_name || `${entity.first_name ?? ''} ${entity.family_name ?? ''}`}
              </h3>
              <p className="text-xs text-gray-500">
                {isAgent ? 'משווק' : 'לקוח'}
              </p>
            </div>
          </div>
          {statusConfig && (
            <Badge className={statusConfig.color}>{statusConfig.text}</Badge>
          )}
        </div>

        {/* Body */}
        <div className="space-y-2 text-sm mb-6 text-gray-700">
          {entity.ID_number && (
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              <span>ת"ז: {entity.ID_number}</span>
            </div>
          )}

          {entity.birth_date && (
            <div className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4" />
              <span>תאריך לידה: {formatDate(entity.birth_date)}</span>
            </div>
          )}

          {entity.open_date && (
            <div className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4" />
              <span>נפתח בתאריך: {formatDate(entity.open_date)}</span>
            </div>
          )}

          {entity.is_locked && (
            <div className="flex items-center gap-2 text-red-600">
              <Lock className="w-4 h-4" />
              <span>נעול</span>
            </div>
          )}

          {entity.risk && (
            <div className="flex items-center gap-2 text-yellow-600">
              <AlertTriangle className="w-4 h-4" />
              <span>סיכון: {entity.risk}</span>
            </div>
          )}

          {entity.note && (
            <div className="text-gray-500 text-sm italic">
              הערות: {entity.note}
            </div>
          )}
        </div>

        {/* Button */}
        <Button
          onClick={handleSelect}
          className={`w-full ${isAgent ? 'bg-purple-600 hover:bg-purple-700' : 'bg-blue-600 hover:bg-blue-700'} text-white`}
        >
          צפה בפרטים
        </Button>
      </CardContent>
    </Card>
  );
}
