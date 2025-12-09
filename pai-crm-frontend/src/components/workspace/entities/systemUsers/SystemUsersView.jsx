
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, Users, Loader2 } from 'lucide-react';
import SystemUsersService from "@/services/entities/SystemUsersService";

import SystemUserModal from './SystemUserModal';
import EntityBanner from '@/components/common/EntityBanner';

const getRoleBadge = (role) => {
    const config = {
        'admin': { color: 'bg-red-100 text-red-800', text: 'מנהל' },
        'user': { color: 'bg-blue-100 text-blue-800', text: 'משתמש' },
        'viewer': { color: 'bg-gray-100 text-gray-800', text: 'צופה' }
    };
    const roleConfig = config[role] || config.user;
    return <Badge className={roleConfig.color}>{roleConfig.text}</Badge>;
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

export default function SystemUsersView({ entity, entityType }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    // Only show this view for agents
    if (entityType !== 'agent') {
        return (
            <div className="text-center py-12">
                <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">לא זמין</h3>
                <p className="text-gray-500">ניהול משתמשים זמין רק עבור משווקים.</p>
            </div>
        );
    }

    const fetchUsers = async () => {
        setLoading(true);
        const { success, results } = await SystemUsersService.getForAgent(entity.id);
        if (success) {
            setUsers(results);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchUsers();
    }, [entity.id]);

    const handleAddNew = () => {
        setEditingUser(null);
        setIsModalOpen(true);
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        setIsModalOpen(true);
    };

    const handleDelete = async (userId) => {
        if (confirm('האם אתה בטוח שברצונך למחוק את המשתמש?')) {
            await SystemUsersService.delete(userId);
            fetchUsers();
        }
    };
    
    const handleSave = () => {
        fetchUsers();
    };

    return (
        <div className="h-full flex flex-col bg-gray-50">
            <EntityBanner entity={entity} entityType={entityType} />
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                            <Users className="w-5 h-5" />
                            משתמשי מערכת
                        </CardTitle>
                        <Button onClick={handleAddNew} className="gap-2">
                            <Plus className="w-4 h-4" />
                            הוסף משתמש
                        </Button>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-8 flex justify-center items-center">
                                <Loader2 className="w-6 h-6 animate-spin text-gray-500 mr-2" />
                                טוען משתמשים...
                            </div>
                        ) : users.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">אין משתמשי מערכת רשומים.</div>
                        ) : (
                            <div className="space-y-4">
                                {users.map(user => (
                                    <div key={user.id} className="border rounded-lg p-4 bg-white shadow-sm flex justify-between items-center">
                                        <div>
                                            <h4 className="font-semibold">{user.first_name} {user.last_name}</h4>
                                            <p className="text-sm text-gray-600">{user.email || `@${user.username}`}</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                {getStatusBadge(user.status)}
                                                {getRoleBadge(user.role)}
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(user)}>
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleDelete(user.id)}>
                                                <Trash2 className="w-4 h-4 text-red-500" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
            
            <SystemUserModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                user={editingUser}
                agentId={entity.id}
                onSave={handleSave}
            />
        </div>
    );
}
