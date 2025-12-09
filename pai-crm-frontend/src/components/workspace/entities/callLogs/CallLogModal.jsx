import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Loader2 } from 'lucide-react';
import CallLogsService from "@/services/entities/CallLogsService";

import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

export default function CallLogModal({ callLog, entity, isOpen, onClose, onSave }) {
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isOpen) {
            setFormData(callLog || {
                call_date: new Date().toISOString().slice(0, 16),
                caller: '',
                subject: '',
                content: '',
                duration: '',
                call_type: 'incoming',
                priority: 'medium',
                follow_up_required: false,
                follow_up_date: '',
                agent_name: 'יעל שמעון', // Mock current user
                status: 'completed'
            });
            setError('');
        }
    }, [callLog, isOpen]);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleContentChange = (value) => {
        setFormData(prev => ({ ...prev, content: value }));
    };

    const handleSave = async () => {
        if (!formData.subject || !formData.content || !formData.caller) {
            setError('יש למלא את כל השדות החובה.');
            return;
        }

        setLoading(true);
        setError('');
        
        try {
            const dataToSave = {
                ...formData,
                entity_id: entity.id,
                entity_type: entity.entityType,
                duration: formData.duration ? parseInt(formData.duration) : null
            };

            const result = await CallLogsService.save(dataToSave);

            if (result.success) {
                onSave();
                onClose();
            } else {
                throw new Error(result.message || 'Failed to save call log');
            }
        } catch (err) {
            setError('שגיאה בשמירת רשומת השיחה.');
        } finally {
            setLoading(false);
        }
    };

    const modules = {
        toolbar: [
            [{ 'header': [1, 2, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered'}, { 'list': 'bullet' }],
            ['link'],
            ['clean']
        ],
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto" dir="rtl">
                <DialogHeader>
                    <DialogTitle>{callLog ? 'עריכת תיעוד שיחה' : 'תיעוד שיחה חדשה'}</DialogTitle>
                </DialogHeader>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4">
                    <div>
                        <Label htmlFor="call_date">תאריך ושעה</Label>
                        <Input
                            id="call_date"
                            type="datetime-local"
                            value={formData.call_date || ''}
                            onChange={(e) => handleInputChange('call_date', e.target.value)}
                        />
                    </div>
                    
                    <div>
                        <Label htmlFor="caller">מי</Label>
                        <Input
                            id="caller"
                            value={formData.caller || ''}
                            onChange={(e) => handleInputChange('caller', e.target.value)}
                            placeholder="שם המתקשר"
                        />
                    </div>
                    
                    <div>
                        <Label htmlFor="call_type">סוג שיחה</Label>
                        <Select onValueChange={(value) => handleInputChange('call_type', value)} value={formData.call_type}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="incoming">נכנסת</SelectItem>
                                <SelectItem value="outgoing">יוצאת</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    
                    <div>
                        <Label htmlFor="subject">נושא השיחה</Label>
                        <Input
                            id="subject"
                            value={formData.subject || ''}
                            onChange={(e) => handleInputChange('subject', e.target.value)}
                            placeholder="נושא השיחה"
                        />
                    </div>
                    
                    <div>
                        <Label htmlFor="duration">משך (דקות)</Label>
                        <Input
                            id="duration"
                            type="number"
                            value={formData.duration || ''}
                            onChange={(e) => handleInputChange('duration', e.target.value)}
                            placeholder="משך בדקות"
                        />
                    </div>
                    
                    <div>
                        <Label htmlFor="priority">דחיפות</Label>
                        <Select onValueChange={(value) => handleInputChange('priority', value)} value={formData.priority}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="low">נמוכה</SelectItem>
                                <SelectItem value="medium">בינונית</SelectItem>
                                <SelectItem value="high">גבוהה</SelectItem>
                                <SelectItem value="urgent">דחופה</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                
                <div className="space-y-4">
                    <div>
                        <Label>תוכן השיחה</Label>
                        <div className="mt-2" dir="ltr">
                            <ReactQuill
                                theme="snow"
                                value={formData.content || ''}
                                onChange={handleContentChange}
                                modules={modules}
                                placeholder="תוכן השיחה..."
                                style={{ height: '200px', marginBottom: '50px' }}
                            />
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 space-x-reverse">
                        <Checkbox
                            id="follow_up_required"
                            checked={formData.follow_up_required || false}
                            onCheckedChange={(checked) => handleInputChange('follow_up_required', checked)}
                        />
                        <Label htmlFor="follow_up_required">נדרש מעקב</Label>
                    </div>
                    
                    {formData.follow_up_required && (
                        <div>
                            <Label htmlFor="follow_up_date">תאריך מעקב</Label>
                            <Input
                                id="follow_up_date"
                                type="date"
                                value={formData.follow_up_date || ''}
                                onChange={(e) => handleInputChange('follow_up_date', e.target.value)}
                            />
                        </div>
                    )}
                    
                    <div>
                        <Label htmlFor="agent_name">שם הנציג</Label>
                        <Input
                            id="agent_name"
                            value={formData.agent_name || ''}
                            onChange={(e) => handleInputChange('agent_name', e.target.value)}
                            placeholder="שם הנציג"
                        />
                    </div>
                    
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                </div>
                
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