
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, Phone, PhoneIncoming, PhoneOutgoing, ArrowUp, ArrowDown, Loader2 } from 'lucide-react';
import CallLogsService from "@/services/entities/CallLogsService";

import CallLogModal from './CallLogModal';
import EntityBanner from '@/components/common/EntityBanner';

const getPriorityBadge = (priority) => {
    const config = {
        'low': { color: 'bg-gray-100 text-gray-800', text: 'נמוכה' },
        'medium': { color: 'bg-blue-100 text-blue-800', text: 'בינונית' },
        'high': { color: 'bg-orange-100 text-orange-800', text: 'גבוהה' },
        'urgent': { color: 'bg-red-100 text-red-800', text: 'דחופה' }
    };
    const priorityConfig = config[priority] || config.medium;
    return <Badge className={priorityConfig.color}>{priorityConfig.text}</Badge>;
};

const getStatusBadge = (status) => {
    const config = {
        'completed': { color: 'bg-green-100 text-green-800', text: 'הושלם' },
        'pending': { color: 'bg-yellow-100 text-yellow-800', text: 'ממתין' },
        'follow_up_needed': { color: 'bg-blue-100 text-blue-800', text: 'נדרש מעקב' }
    };
    const statusConfig = config[status] || config.completed;
    return <Badge className={statusConfig.color}>{statusConfig.text}</Badge>;
};

const getCallTypeIcon = (type) => {
    return type === 'incoming' ? 
        <PhoneIncoming className="w-4 h-4 text-green-600" /> : 
        <PhoneOutgoing className="w-4 h-4 text-blue-600" />;
};

export default function CallLogsView({ entity, entityType }) {
    const [callLogs, setCallLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingLog, setEditingLog] = useState(null); // Renamed from editingCall

    const fetchCallLogs = async () => {
        setLoading(true);
        const { success, results } = await CallLogsService.getForEntity(entity.id, entityType);
        if (success) {
            setCallLogs(results);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchCallLogs();
    }, [entity.id, entityType]);

    const handleAddNew = () => { // Renamed from handleAdd
        setEditingLog(null);
        setIsModalOpen(true);
    };

    const handleEdit = (log) => { // Parameter renamed from call to log
        setEditingLog(log);
        setIsModalOpen(true);
    };

    const handleDelete = async (callId) => {
        if (confirm('האם אתה בטוח שברצונך למחוק רשומת שיחה זו?')) {
            await CallLogsService.delete(callId);
            fetchCallLogs();
        }
    };
    
    const handleSave = () => {
        fetchCallLogs();
    };

    return (
        <div className="h-full flex flex-col bg-gray-50">
            <EntityBanner entity={entity} entityType={entityType} />
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                            <Phone className="w-5 h-5" />
                            יומן שיחות
                        </CardTitle>
                        <Button onClick={handleAddNew} className="gap-2">
                            <Plus className="w-4 h-4" />
                            הוסף שיחה
                        </Button>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-8 flex justify-center items-center">
                                <Loader2 className="w-6 h-6 animate-spin text-gray-500 mr-2" />
                                טוען יומן שיחות...
                            </div>
                        ) : callLogs.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">אין שיחות מתועדות.</div>
                        ) : (
                            <div className="space-y-4">
                                {callLogs.map(log => (
                                    <div key={log.id} className="border rounded-lg p-4 bg-white shadow-sm">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <div className="flex items-center gap-3 mb-2">
                                                    {getCallTypeIcon(log.call_type)}
                                                    <h4 className="font-semibold">{log.subject}</h4>
                                                    {getPriorityBadge(log.priority)}
                                                </div>
                                                <div
                                                    className="prose prose-sm text-gray-700 max-w-none"
                                                    dangerouslySetInnerHTML={{ __html: log.content }}
                                                />
                                                <div className="text-xs text-gray-500 pt-2 border-t mt-2">
                                                    <span>{new Date(log.call_date).toLocaleString('he-IL')}</span>
                                                    <span className="mx-2">|</span>
                                                    <span>משך: {log.duration} דקות</span>
                                                    <span className="mx-2">|</span>
                                                    <span>נציג: {log.agent_name}</span>
                                                    {log.follow_up_required && <span> | נדרש מעקב</span>}
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button variant="ghost" size="icon" onClick={() => handleEdit(log)}>
                                                    <Edit className="w-4 h-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" onClick={() => handleDelete(log.id)}>
                                                    <Trash2 className="w-4 h-4 text-red-500" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <CallLogModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    log={editingLog} // Prop name changed from callLog to log
                    onSave={handleSave}
                    entityId={entity.id} // New prop
                    entityType={entityType} // New prop
                />
            </div>
        </div>
    );
}
