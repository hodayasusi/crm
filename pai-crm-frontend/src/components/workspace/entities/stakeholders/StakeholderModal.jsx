import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';
import StakeholdersService from "@/services/entities/StakeholdersService";


export default function StakeholderModal({ stakeholder, agentId, isOpen, onClose, onSave }) {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        stakeholder_type: 'partner',
        company: '',
        position: '',
        phone: '',
        email: '',
        id_number: '',
        birth_date: '',
        join_date: '',
        end_date: '',
        ownership_percentage: '',
        investment_amount: '',
        status: 'active',
        notes: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isOpen) {
            setFormData(stakeholder || {
                first_name: '',
                last_name: '',
                stakeholder_type: 'partner',
                company: '',
                position: '',
                phone: '',
                email: '',
                id_number: '',
                birth_date: '',
                join_date: '',
                end_date: '',
                ownership_percentage: '',
                investment_amount: '',
                status: 'active',
                notes: ''
            });
            setError('');
        }
    }, [stakeholder, isOpen]);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = async () => {
        if (!formData.first_name || !formData.last_name || !formData.stakeholder_type) {
            setError('יש למלא את השדות החובה: שם פרטי, שם משפחה וסוג בעל עניין.');
            return;
        }

        setLoading(true);
        setError('');
        
        try {
            const dataToSave = {
                ...formData,
                agent_id: agentId,
                ownership_percentage: formData.ownership_percentage ? parseFloat(formData.ownership_percentage) : undefined,
                investment_amount: formData.investment_amount ? parseFloat(formData.investment_amount) : undefined
            };

            const result = await StakeholdersService.save(dataToSave);

            if (result.success) {
                onSave();
                onClose();
            } else {
                throw new Error(result.message || 'Failed to save stakeholder');
            }
        } catch (err) {
            setError('שגיאה בשמירת בעל העניין.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto" dir="rtl">
                <DialogHeader>
                    <DialogTitle>{stakeholder ? 'עריכת בעל עניין' : 'הוספת בעל עניין'}</DialogTitle>
                </DialogHeader>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
                    <div>
                        <Label htmlFor="first_name">שם פרטי *</Label>
                        <Input
                            id="first_name"
                            value={formData.first_name}
                            onChange={(e) => handleInputChange('first_name', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="last_name">שם משפחה *</Label>
                        <Input
                            id="last_name"
                            value={formData.last_name}
                            onChange={(e) => handleInputChange('last_name', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="stakeholder_type">סוג בעל עניין *</Label>
                        <Select onValueChange={(value) => handleInputChange('stakeholder_type', value)} value={formData.stakeholder_type}>
                            <SelectTrigger id="stakeholder_type">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="partner">שותף</SelectItem>
                                <SelectItem value="investor">משקיע</SelectItem>
                                <SelectItem value="advisor">יועץ</SelectItem>
                                <SelectItem value="board_member">חבר דירקטוריון</SelectItem>
                                <SelectItem value="supplier">ספק</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label htmlFor="company">חברה</Label>
                        <Input
                            id="company"
                            value={formData.company}
                            onChange={(e) => handleInputChange('company', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="position">תפקיד</Label>
                        <Input
                            id="position"
                            value={formData.position}
                            onChange={(e) => handleInputChange('position', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="phone">טלפון</Label>
                        <Input
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="email">אימייל</Label>
                        <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="id_number">מספר ת.ז.</Label>
                        <Input
                            id="id_number"
                            value={formData.id_number}
                            onChange={(e) => handleInputChange('id_number', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="birth_date">תאריך לידה</Label>
                        <Input
                            id="birth_date"
                            type="date"
                            value={formData.birth_date}
                            onChange={(e) => handleInputChange('birth_date', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="join_date">תאריך הצטרפות</Label>
                        <Input
                            id="join_date"
                            type="date"
                            value={formData.join_date}
                            onChange={(e) => handleInputChange('join_date', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="end_date">תאריך סיום</Label>
                        <Input
                            id="end_date"
                            type="date"
                            value={formData.end_date}
                            onChange={(e) => handleInputChange('end_date', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="ownership_percentage">אחוז החזקה</Label>
                        <Input
                            id="ownership_percentage"
                            type="number"
                            step="0.1"
                            min="0"
                            max="100"
                            value={formData.ownership_percentage}
                            onChange={(e) => handleInputChange('ownership_percentage', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="investment_amount">סכום השקעה</Label>
                        <Input
                            id="investment_amount"
                            type="number"
                            min="0"
                            value={formData.investment_amount}
                            onChange={(e) => handleInputChange('investment_amount', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="status">סטטוס</Label>
                        <Select onValueChange={(value) => handleInputChange('status', value)} value={formData.status}>
                            <SelectTrigger id="status">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="active">פעיל</SelectItem>
                                <SelectItem value="inactive">לא פעיל</SelectItem>
                                <SelectItem value="pending">ממתין</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="md:col-span-3">
                        <Label htmlFor="notes">הערות</Label>
                        <Textarea
                            id="notes"
                            value={formData.notes}
                            onChange={(e) => handleInputChange('notes', e.target.value)}
                            rows={3}
                        />
                    </div>
                </div>
                
                {error && <p className="text-red-500 text-sm">{error}</p>}
                
                <DialogFooter>
                    <Button variant="outline" onClick={onClose} disabled={loading}>ביטול</Button>
                    <Button onClick={handleSave} disabled={loading}>
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'שמור'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}