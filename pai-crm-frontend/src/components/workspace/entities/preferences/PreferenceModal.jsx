import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, X } from 'lucide-react';
import PreferencesService from "@/services/entities/PreferencesService";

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
        'en': 'English',
        'ru': 'רוסית'
    }
};

export default function PreferenceModal({ isOpen, onClose, preference, entityId, entityType, onSave }) {
    const [formData, setFormData] = useState({
        preference_type: '',
        value: ''
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (isOpen) {
            if (preference) {
                setFormData({
                    preference_type: preference.preference_type || '',
                    value: preference.value || ''
                });
            } else {
                setFormData({
                    preference_type: '',
                    value: ''
                });
            }
            setErrors({});
            setLoading(false);
        }
    }, [isOpen, preference]);

    const handleFieldChange = (field, value) => {
        setFormData(prev => {
            const updated = { ...prev, [field]: value };
            
            // איפוס הערך כשמשנים את סוג ההעדפה
            if (field === 'preference_type') {
                updated.value = '';
            }
            
            return updated;
        });
        
        if (errors[field]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.preference_type) newErrors.preference_type = 'יש לבחור סוג העדפה';
        if (!formData.value) newErrors.value = 'יש לבחור ערך';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setLoading(true);
        try {
            const dataToSave = {
                ...formData,
                entity_id: entityId,
                entity_type: entityType
            };

            if (preference) {
                dataToSave.id = preference.id;
            }

            await savePreference(dataToSave);
            onSave();
            onClose();
        } catch (error) {
            console.error('Error saving preference:', error);
            setErrors({ form: 'שגיאה בשמירת ההעדפה' });
        } finally {
            setLoading(false);
        }
    };

    const getAvailableValues = () => {
        if (!formData.preference_type) return [];
        return Object.entries(PREFERENCE_VALUES[formData.preference_type] || {});
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[400px]" dir="rtl">
                <DialogHeader>
                    <DialogTitle>
                        {preference ? 'עריכת העדפה' : 'הוספת העדפה חדשה'}
                    </DialogTitle>
                    <DialogClose asChild>
                        <Button variant="ghost" size="icon" className="absolute top-4 left-4">
                            <X className="h-4 w-4" />
                        </Button>
                    </DialogClose>
                </DialogHeader>

                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div>
                            <Label htmlFor="preference_type">סוג העדפה*</Label>
                            <Select 
                                value={formData.preference_type} 
                                onValueChange={(val) => handleFieldChange('preference_type', val)}
                            >
                                <SelectTrigger id="preference_type">
                                    <SelectValue placeholder="בחר סוג העדפה" />
                                </SelectTrigger>
                                <SelectContent>
                                    {Object.entries(PREFERENCE_TYPES).map(([key, label]) => (
                                        <SelectItem key={key} value={key}>{label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.preference_type && <p className="text-red-500 text-xs mt-1">{errors.preference_type}</p>}
                        </div>

                        <div>
                            <Label htmlFor="value">ערך*</Label>
                            <Select 
                                value={formData.value} 
                                onValueChange={(val) => handleFieldChange('value', val)}
                                disabled={!formData.preference_type}
                            >
                                <SelectTrigger id="value">
                                    <SelectValue placeholder="בחר ערך" />
                                </SelectTrigger>
                                <SelectContent>
                                    {getAvailableValues().map(([key, label]) => (
                                        <SelectItem key={key} value={key}>{label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.value && <p className="text-red-500 text-xs mt-1">{errors.value}</p>}
                        </div>

                        {errors.form && <p className="text-red-500 text-sm text-center">{errors.form}</p>}
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>
                            ביטול
                        </Button>
                        <Button type="submit" disabled={loading}>
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {preference ? 'עדכן העדפה' : 'שמור העדפה'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}