import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';
import SystemUsersService from "@/services/entities/SystemUsersService";


export default function SystemUserModal({ user, agentId, isOpen, onClose, onSave }) {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        username: '',
        email: '',
        phone: '',
        role: 'user',
        status: 'pending',
        birth_date: '',
        gender: '',
        id_number: '',
        hire_date: '',
        salary: '',
        commission_rate: '',
        department: '',
        is_locked: false,
        notes: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isOpen) {
            setFormData(user || {
                first_name: '',
                last_name: '',
                username: '',
                email: '',
                phone: '',
                role: 'user',
                status: 'pending',
                birth_date: '',
                gender: '',
                id_number: '',
                hire_date: '',
                salary: '',
                commission_rate: '',
                department: '',
                is_locked: false,
                notes: ''
            });
            setError('');
        }
    }, [user, isOpen]);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = async () => {
        if (!formData.first_name || !formData.last_name || !formData.username || !formData.email) {
            setError('יש למלא את השדות החובה: שם פרטי, שם משפחה, שם משתמש ואימייל.');
            return;
        }

        setLoading(true);
        setError('');
        
        try {
            const dataToSave = {
                ...formData,
                agent_id: agentId,
                salary: formData.salary ? parseFloat(formData.salary) : undefined,
                commission_rate: formData.commission_rate ? parseFloat(formData.commission_rate) : undefined
            };

            const result = await SystemUsersService.save(dataToSave);

            if (result.success) {
                onSave();
                onClose();
            } else {
                throw new Error(result.message || 'Failed to save user');
            }
        } catch (err) {
            setError('שגיאה בשמירת המשתמש.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto" dir="rtl">
                <DialogHeader>
                    <DialogTitle>{user ? 'עריכת משתמש' : 'הוספת משתמש'}</DialogTitle>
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
                        <Label htmlFor="username">שם משתמש *</Label>
                        <Input
                            id="username"
                            value={formData.username}
                            onChange={(e) => handleInputChange('username', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="email">אימייל *</Label>
                        <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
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
                        <Label htmlFor="role">תפקיד</Label>
                        <Select onValueChange={(value) => handleInputChange('role', value)} value={formData.role}>
                            <SelectTrigger id="role">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="admin">מנהל</SelectItem>
                                <SelectItem value="user">משתמש</SelectItem>
                                <SelectItem value="viewer">צופה</SelectItem>
                            </SelectContent>
                        </Select>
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

                    <div>
                        <Label htmlFor="gender">מגדר</Label>
                        <Select onValueChange={(value) => handleInputChange('gender', value)} value={formData.gender}>
                            <SelectTrigger id="gender">
                                <SelectValue placeholder="בחר מגדר" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="male">זכר</SelectItem>
                                <SelectItem value="female">נקבה</SelectItem>
                            </SelectContent>
                        </Select>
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
                        <Label htmlFor="id_number">מספר ת.ז.</Label>
                        <Input
                            id="id_number"
                            value={formData.id_number}
                            onChange={(e) => handleInputChange('id_number', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="hire_date">תאריך תחילת עבודה</Label>
                        <Input
                            id="hire_date"
                            type="date"
                            value={formData.hire_date}
                            onChange={(e) => handleInputChange('hire_date', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="department">מחלקה</Label>
                        <Input
                            id="department"
                            value={formData.department}
                            onChange={(e) => handleInputChange('department', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="salary">שכר</Label>
                        <Input
                            id="salary"
                            type="number"
                            value={formData.salary}
                            onChange={(e) => handleInputChange('salary', e.target.value)}
                        />
                    </div>

                    <div>
                        <Label htmlFor="commission_rate">אחוז עמלה</Label>
                        <Input
                            id="commission_rate"
                            type="number"
                            step="0.1"
                            value={formData.commission_rate}
                            onChange={(e) => handleInputChange('commission_rate', e.target.value)}
                        />
                    </div>

                    <div className="md:col-span-3">
                        <div className="flex items-center space-x-2 space-x-reverse">
                            <Checkbox
                                id="is_locked"
                                checked={formData.is_locked}
                                onCheckedChange={(checked) => handleInputChange('is_locked', checked)}
                            />
                            <Label htmlFor="is_locked">משתמש נעול</Label>
                        </div>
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