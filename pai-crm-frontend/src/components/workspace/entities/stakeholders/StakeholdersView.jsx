
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Plus, Edit, Trash2, Briefcase, UserCheck } from 'lucide-react';
import StakeholdersService from "@/services/entities/StakeholdersService";

import StakeholderModal from './StakeholderModal';
import EntityBanner from '@/components/common/EntityBanner';

const getStakeholderTypeBadge = (type) => {
    const config = {
        'partner': { color: 'bg-blue-100 text-blue-800', text: 'שותף' },
        'investor': { color: 'bg-green-100 text-green-800', text: 'משקיע' },
        'advisor': { color: 'bg-purple-100 text-purple-800', text: 'יועץ' },
        'board_member': { color: 'bg-orange-100 text-orange-800', text: 'חבר דירקטוריון' },
        'supplier': { color: 'bg-gray-100 text-gray-800', text: 'ספק' }
    };
    const typeConfig = config[type] || config.partner;
    return <Badge className={typeConfig.color}>{typeConfig.text}</Badge>;
};

const getStatusBadge = (status) => {
    const config = {
        'active': { color: 'bg-green-100 text-green-800', text: 'פעיל' },
        'inactive': { color: 'bg-gray-100 text-gray-800', text: 'לא פעיל' },
        'pending': { color: 'bg-yellow-100 text-yellow-800', text: 'ממתין' }
    };
    const statusConfig = config[status] || config.pending;
    return <Badge className={statusConfig.color}>{statusConfig.text}</Badge>;
};

export default function StakeholdersView({ entity, entityType }) {
    const [stakeholders, setStakeholders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStakeholder, setEditingStakeholder] = useState(null);

    // Only show this view for agents
    if (entityType !== 'agent') {
        return (
            <div className="text-center py-12">
                <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">לא זמין</h3>
                <p className="text-gray-500">ניהול בעלי עניין זמין רק עבור משווקים.</p>
            </div>
        );
    }

    const fetchStakeholders = async () => {
        setLoading(true);
        const { success, results } = await StakeholdersService.getForEntity(entity.id);
        if (success) {
            setStakeholders(results);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchStakeholders();
    }, [entity.id]);

    const handleAddNew = () => {
        setEditingStakeholder(null);
        setIsModalOpen(true);
    };

    const handleEdit = (stakeholder) => {
        setEditingStakeholder(stakeholder);
        setIsModalOpen(true);
    };

    const handleDelete = async (stakeholderId) => {
        if (confirm('האם אתה בטוח שברצונך למחוק את בעל העניין?')) {
            await StakeholdersService.delete(stakeholderId);
            fetchStakeholders();
        }
    };
    
    const handleSave = () => {
        fetchStakeholders();
    };

    return (
        <div className="h-full flex flex-col bg-gray-50">
            <EntityBanner entity={entity} entityType={entityType} />
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                            <Briefcase className="w-5 h-5" />
                            בעלי עניין
                        </CardTitle>
                        <Button onClick={handleAddNew} className="gap-2">
                            <Plus className="w-4 h-4" />
                            הוסף בעל עניין
                        </Button>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-8 flex justify-center items-center">
                                <Loader2 className="w-6 h-6 animate-spin text-gray-500 mr-2" />
                                טוען בעלי עניין...
                            </div>
                        ) : stakeholders.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">
                                <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                אין בעלי עניין רשומים.
                                <p className="text-gray-500 mb-4">לא נוספו בעלי עניין עבור המשווק הזה.</p>
                                <Button onClick={handleAddNew} variant="outline">הוסף בעל עניין ראשון</Button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {stakeholders.map(holder => (
                                    <div key={holder.id} className="border rounded-lg p-4 bg-white shadow-sm flex justify-between items-center">
                                        <div>
                                            <h4 className="font-semibold">{holder.first_name} {holder.last_name}</h4>
                                            <p className="text-sm text-gray-600">{holder.position} ב-{holder.company}</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                {getStatusBadge(holder.status)}
                                                {getStakeholderTypeBadge(holder.stakeholder_type)}
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(holder)}>
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleDelete(holder.id)}>
                                                <Trash2 className="w-4 h-4 text-red-500" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <StakeholderModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    stakeholder={editingStakeholder}
                    agentId={entity.id}
                    onSave={handleSave}
                />
            </div>
        </div>
    );
}
