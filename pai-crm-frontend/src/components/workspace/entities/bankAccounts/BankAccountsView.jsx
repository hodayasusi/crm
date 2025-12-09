
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Landmark, Star, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import BankAccountModal from './BankAccountModal';
import BankAccountsService from "@/services/entities/BankAccountsService";

import EntityBanner from '@/components/common/EntityBanner';

const getStatusBadge = (status) => {
    const config = {
        'active': { color: 'bg-green-100 text-green-800', text: 'פעיל' },
        'inactive': { color: 'bg-gray-100 text-gray-800', text: 'לא פעיל' },
        'blocked': { color: 'bg-red-100 text-red-800', text: 'חסום' }
    };
    const statusConfig = config[status] || config.active;
    return <Badge className={statusConfig.color}>{statusConfig.text}</Badge>;
};

export default function BankAccountsView({ entity, entityType }) {
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAccount, setEditingAccount] = useState(null);

    const fetchAccounts = async () => {
        setLoading(true);
        const { success, results } = await BankAccountsService.getForEntity(entity.id_entity);
        if (success) {
            setAccounts(results);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchAccounts();
    }, [entity.id, entityType]);

    const handleAddNew = () => { // Renamed from handleAdd
        setEditingAccount(null);
        setIsModalOpen(true);
    };

    const handleEdit = (account) => {
        setEditingAccount(account);
        setIsModalOpen(true);
    };

    const handleDelete = async (accountId) => {
        if (confirm('האם אתה בטוח שברצונך למחוק את החשבון?')) {
            await BankAccountsService.delete(accountId);
            fetchAccounts(); // Refresh list
        }
    };
    
    const handleSave = () => {
        fetchAccounts();
    };

    return (
        <div className="h-full flex flex-col bg-gray-50">
            <EntityBanner entity={entity} entityType={entityType} />
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                            <Landmark className="w-5 h-5" />
                            חשבונות בנק
                        </CardTitle>
                        <Button onClick={handleAddNew} className="gap-2">
                            <Plus className="w-4 h-4" />
                            הוסף חשבון
                        </Button>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-8 flex justify-center items-center">
                                <Loader2 className="w-6 h-6 animate-spin text-gray-500 mr-2" />
                                טוען חשבונות...
                            </div>
                        ) : accounts.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">
                                <Landmark className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">אין חשבונות בנק רשומים.</h3>
                                <p className="mb-4">התחל על ידי הוספת חשבון בנק חדש לישות זו.</p>
                                <Button onClick={handleAddNew} variant="outline">הוסף חשבון ראשון</Button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {accounts.map(account => (
                                    <div key={account.id} className="border rounded-lg p-4 bg-white shadow-sm flex justify-between items-center">
                                        <div className="flex items-center gap-4">
                                            {account.is_primary && <Star className="w-5 h-5 text-yellow-500 fill-current" />}
                                            <div>
                                                <h4 className="font-semibold">{account.bank_name} (סניף {account.branch_code})</h4>
                                                <p className="text-lg font-mono">{account.account_number}</p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    {getStatusBadge(account.status)}
                                                    <Badge variant="outline">{account.account_type}</Badge>
                                                    <Badge variant="secondary">{account.currency}</Badge>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(account)}>
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleDelete(account.id)}>
                                                <Trash2 className="w-4 h-4 text-red-500" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <BankAccountModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    account={editingAccount}
                    onSave={handleSave}
                    entityId={entity.id}
                    entityType={entityType}
                />
            </div>
        </div>
    );
}
