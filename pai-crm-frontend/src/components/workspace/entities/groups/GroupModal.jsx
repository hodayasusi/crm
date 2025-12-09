import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { validateRequired } from '@/lib/validators';

export default function GroupModal({ isOpen, onClose, onSave, group }) {
    const [formData, setFormData] = useState({});
    const [isSaving, setIsSaving] = useState(false);
    const [errors, setErrors] = useState({});
    const isEditing = !!group;

    useEffect(() => {
        if (isOpen) {
            setErrors({});
            const initialData = {
                group_name: '',
                description: '',
                group_type: 'customer',
                status: 'active',
                max_members: '',
                created_by: 'מנהל מערכת' // This should be dynamic in a real app
            };
            setFormData(isEditing ? { ...initialData, ...group } : initialData);
        }
    }, [isOpen, group, isEditing]);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
        }
    };
    
    const validateForm = () => {
        const newErrors = {};
        if (!validateRequired(formData.group_name)) newErrors.group_name = 'שדה שם קבוצה הוא חובה.';
        if (!validateRequired(formData.group_type)) newErrors.group_type = 'שדה סוג קבוצה הוא חובה.';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }
        setIsSaving(true);
        try {
            await onSave(formData);
        } catch (error) {
            console.error('Error saving group:', error);
            setErrors({ general: 'שגיאה בשמירה. נסה שוב.' });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent dir="rtl">
                <DialogHeader>
                    <DialogTitle>{isEditing ? 'עריכת קבוצה' : 'הוספת קבוצה חדשה'}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 pt-4">
                    {errors.general && (
                        <div className="bg-red-50 border border-red-200 rounded-md p-3">
                            <p className="text-red-700 text-sm">{errors.general}</p>
                        </div>
                    )}
                    
                    <div>
                        <Input
                            placeholder="שם הקבוצה"
                            value={formData.group_name || ''}
                            onChange={(e) => handleInputChange('group_name', e.target.value)}
                        />
                        {errors.group_name && <p className="text-red-500 text-xs mt-1">{errors.group_name}</p>}
                    </div>
                    
                    <Textarea
                        placeholder="תיאור (אופציונלי)"
                        value={formData.description || ''}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                    />
                    
                    <div>
                        <Select value={formData.group_type || 'customer'} onValueChange={(value) => handleInputChange('group_type', value)}>
                            <SelectTrigger>
                                <SelectValue placeholder="סוג קבוצה" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="customer">לקוחות</SelectItem>
                                <SelectItem value="agent">משווקים</SelectItem>
                                <SelectItem value="mixed">מעורב</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.group_type && <p className="text-red-500 text-xs mt-1">{errors.group_type}</p>}
                    </div>
                    
                    <Input
                        type="number"
                        placeholder="מקסימום חברים (אופציונלי)"
                        value={formData.max_members || ''}
                        onChange={(e) => handleInputChange('max_members', e.target.value === '' ? '' : Number(e.target.value))}
                    />
                    
                    <Select value={formData.status || 'active'} onValueChange={(value) => handleInputChange('status', value)}>
                        <SelectTrigger>
                            <SelectValue placeholder="סטטוס" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="active">פעיל</SelectItem>
                            <SelectItem value="inactive">לא פעיל</SelectItem>
                        </SelectContent>
                    </Select>
                    
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type="button" variant="outline">ביטול</Button>
                        </DialogClose>
                        <Button type="submit" disabled={isSaving}>
                            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            שמור
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}