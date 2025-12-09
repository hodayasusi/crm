
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Plus, Edit, Trash2, Tag } from 'lucide-react';
import PricingPlansService from "@/services/entities/PricingPlansService";
 // Removed create and update from apiService as they are not used directly here
import PricingPlanModal from './PricingPlanModal';
import EntityBanner from '@/components/common/EntityBanner';

const getStatusBadge = (status) => {
    const config = {
        'active': { color: 'bg-green-100 text-green-800', text: 'פעיל' },
        'inactive': { color: 'bg-gray-100 text-gray-800', text: 'לא פעיל' },
        'draft': { color: 'bg-yellow-100 text-yellow-800', text: 'טיוטה' }
    };
    const statusConfig = config[status] || config.draft;
    return <Badge className={statusConfig.color}>{statusConfig.text}</Badge>;
};

export default function PricingPlansView({ entity, entityType }) {
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPlan, setEditingPlan] = useState(null);

    // Only show this view for agents
    if (entityType !== 'agent') {
        return (
            <div className="text-center py-12">
                <Tag className="w-12 h-12 text-gray-300 mx-auto mb-4" /> {/* Changed icon here too */}
                <h3 className="text-lg font-medium text-gray-900 mb-2">לא זמין</h3>
                <p className="text-gray-500">ניהול תוכניות תמחור זמין רק עבור משווקים.</p>
            </div>
        );
    }

    const fetchPlans = async () => {
        setLoading(true);
        const { success, results } = await PricingPlansService.getForEntity(entity.id);
        if (success) {
            setPlans(results);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchPlans();
    }, [entity.id]);

    const handleAddNew = () => { // Renamed from handleAdd
        setEditingPlan(null);
        setIsModalOpen(true);
    };

    const handleEdit = (plan) => {
        setEditingPlan(plan);
        setIsModalOpen(true);
    };

    const handleDelete = async (planId) => {
        if (confirm('האם אתה בטוח שברצונך למחוק תכנית זו?')) {
            await PricingPlansService.delete(planId);
            fetchPlans();
        }
    };
    
    const handleSave = () => {
        fetchPlans();
    };

    return (
        <div className="h-full flex flex-col bg-gray-50">
            <EntityBanner entity={entity} entityType={entityType} />
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                            <Tag className="w-5 h-5" />
                            תכניות תמחור
                        </CardTitle>
                        <Button onClick={handleAddNew} className="gap-2"> {/* Used handleAddNew */}
                            <Plus className="w-4 h-4" />
                            הוסף תכנית
                        </Button>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-8 flex justify-center items-center">
                                <Loader2 className="w-6 h-6 animate-spin text-gray-500 mr-2" />
                                טוען תכניות תמחור...
                            </div>
                        ) : plans.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">
                                <Tag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">אין תוכניות תמחור</h3>
                                <p className="text-gray-500 mb-4">לא הוגדרו תוכניות תמחור עבור המשווק הזה.</p>
                                <Button onClick={handleAddNew} variant="outline">הוסף תוכנית ראשונה</Button> {/* Used handleAddNew */}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {plans.map(plan => (
                                    <div key={plan.id} className="border rounded-lg p-4 bg-white shadow-sm flex justify-between items-center">
                                        <div>
                                            <h4 className="font-semibold">{plan.plan_name}</h4>
                                            <p className="text-sm text-gray-600">מספר: {plan.plan_number}</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                {getStatusBadge(plan.status)}
                                                <Badge variant="secondary">{plan.plan_type}</Badge>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(plan)}>
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleDelete(plan.id)}>
                                                <Trash2 className="w-4 h-4 text-red-500" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <PricingPlanModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    plan={editingPlan}
                    agentId={entity.id}
                    onSave={handleSave}
                />
            </div>
        </div>
    );
}
