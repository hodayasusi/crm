
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Loader2, Plus, Edit, Trash2, Settings, Languages, Clock } from 'lucide-react';
import PreferencesService from "@/services/entities/PreferencesService";

import PreferenceModal from './PreferenceModal';
import EntityBanner from '@/components/common/EntityBanner';

const PREFERENCE_TYPES = {
    timezone: 'אזור זמן',
    language: 'שפת מערכת'
};

const PREFERENCE_VALUES = {
    timezone: {
        'Asia/Jerusalem': 'ישראל (GMT+2/3)',
        'Europe/London': 'לונדון (GMT+0/1)',
        'America/New_York': 'ניו יורק (GMT-5/4)'
    },
    language: {
        'he': 'עברית',
        'en': 'אנגלית',
        'ru': 'רוסית'
    }
};

const getPreferenceDisplay = (type, value) => {
    if (PREFERENCE_VALUES[type] && PREFERENCE_VALUES[type][value]) {
        return PREFERENCE_VALUES[type][value];
    }
    return value;
};

const getPreferenceIcon = (type) => {
    switch (type) {
        case 'timezone':
            return <Clock className="w-5 h-5 text-blue-500" />;
        case 'language':
            return <Languages className="w-5 h-5 text-green-500" />;
        default:
            return <Settings className="w-5 h-5 text-gray-500" />;
    }
};

export default function PreferencesView({ entity, entityType }) {
    const [preferences, setPreferences] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPreference, setEditingPreference] = useState(null);

    const fetchPreferences = async () => {
        setLoading(true);
        const { success, results } = await PreferencesService.getForEntity(entity.id, entityType);
        if (success) {
            setPreferences(results);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchPreferences();
    }, [entity.id, entityType]);

    const handleAddNew = () => {
        setEditingPreference(null);
        setIsModalOpen(true);
    };

    const handleEdit = (preference) => {
        setEditingPreference(preference);
        setIsModalOpen(true);
    };

    const handleDelete = async (preferenceId) => {
        if (confirm('האם אתה בטוח שברצונך למחוק העדפה זו?')) {
            await PreferencesService.delete(preferenceId);
            fetchPreferences();
        }
    };
    
    const handleSave = () => {
        fetchPreferences();
    };

    return (
        <div className="h-full flex flex-col bg-gray-50">
            <EntityBanner entity={entity} entityType={entityType} />
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                            <Settings className="w-5 h-5 text-gray-700" />
                            העדפות
                        </CardTitle>
                        <Button onClick={handleAddNew} className="gap-2">
                            <Plus className="w-4 h-4" />
                            הוסף העדפה
                        </Button>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-8 flex justify-center items-center">
                                <Loader2 className="w-6 h-6 animate-spin text-gray-500 mr-2" />
                                טוען העדפות...
                            </div>
                        ) : preferences.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">
                                <Settings className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">אין העדפות מוגדרות</h3>
                                <p className="text-gray-500 mb-4">לא הוגדרו העדפות עבור {entityType === 'customer' ? 'לקוח' : 'משווק'} זה.</p>
                                <Button onClick={handleAddNew} variant="outline">הגדר העדפה ראשונה</Button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {preferences.map(pref => (
                                    <div key={pref.id} className="border rounded-lg p-4 bg-white shadow-sm flex justify-between items-center">
                                        <div className="flex items-center gap-3">
                                            {getPreferenceIcon(pref.preference_type)}
                                            <div>
                                                <p className="font-semibold text-gray-800">{PREFERENCE_TYPES[pref.preference_type] || pref.preference_type}</p>
                                                <p className="text-lg text-gray-600">{getPreferenceDisplay(pref.preference_type, pref.value)}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(pref)} title="ערוך">
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleDelete(pref.id)} title="מחק">
                                                <Trash2 className="w-4 h-4 text-red-500" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
            
            <PreferenceModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                preference={editingPreference}
                entityId={entity.id}
                entityType={entityType}
                onSave={handleSave}
            />
        </div>
    );
}
