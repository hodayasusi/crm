import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PricingPlansService from "@/services/entities/PricingPlansService";

import { Loader2 } from 'lucide-react';

const PricingPlanModal = ({ isOpen, onClose, plan, agentId, onSave }) => {
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (plan) {
            setFormData({ ...plan });
        } else {
            setFormData({
                agent_id: agentId,
                plan_name: '',
                plan_number: '',
                plan_type: '',
                plan_subtype: '',
                status: 'draft',
                start_date: '',
                end_date: '',
                notes: ''
            });
        }
    }, [plan, agentId, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSelectChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        await PricingPlansService.save(formData);
        setLoading(false);
        onSave();
        onClose();
    };

    const planTypes = ['רגילה', 'עסקית', 'פרטית', 'מיוחדת'];
    const planSubtypes = ['חודשית', 'שנתית', 'סמסטריאלית', 'חד-פעמית'];
    const statuses = {
        draft: 'טיוטה',
        active: 'פעיל',
        inactive: 'לא פעיל'
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose} dir="rtl">
            <DialogContent className="sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>{plan ? 'עריכת תכנית תמחור' : 'הוספת תכנית תמחור'}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="plan_name">שם תכנית</Label>
                        <Input id="plan_name" name="plan_name" value={formData.plan_name || ''} onChange={handleChange} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="plan_number">מספר תכנית</Label>
                        <Input id="plan_number" name="plan_number" value={formData.plan_number || ''} onChange={handleChange} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="plan_type">סוג תכנית</Label>
                        <Select name="plan_type" value={formData.plan_type || ''} onValueChange={(v) => handleSelectChange('plan_type', v)}>
                            <SelectTrigger><SelectValue placeholder="בחר סוג" /></SelectTrigger>
                            <SelectContent>
                                {planTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="plan_subtype">תת סוג</Label>
                        <Select name="plan_subtype" value={formData.plan_subtype || ''} onValueChange={(v) => handleSelectChange('plan_subtype', v)}>
                            <SelectTrigger><SelectValue placeholder="בחר תת סוג" /></SelectTrigger>
                            <SelectContent>
                                {planSubtypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="status">סטטוס</Label>
                        <Select name="status" value={formData.status || 'draft'} onValueChange={(v) => handleSelectChange('status', v)}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                                {Object.entries(statuses).map(([key, value]) => <SelectItem key={key} value={key}>{value}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="start_date">תאריך פתיחה</Label>
                        <Input id="start_date" name="start_date" type="date" value={formData.start_date || ''} onChange={handleChange} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="end_date">תאריך סגירה</Label>
                        <Input id="end_date" name="end_date" type="date" value={formData.end_date || ''} onChange={handleChange} />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="notes">הערות</Label>
                        <Textarea id="notes" name="notes" value={formData.notes || ''} onChange={handleChange} />
                    </div>
                </form>
                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>ביטול</Button>
                    <Button type="submit" onClick={handleSubmit} disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        שמור
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default PricingPlanModal;