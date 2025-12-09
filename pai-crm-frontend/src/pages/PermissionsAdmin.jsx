import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Shield, Save, ArrowRight, Key } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/lib/utils';

const permissionsConfig = [
    { id: 'view_customer', label: 'צפייה בלקוחות' },
    { id: 'edit_customer', label: 'עריכת לקוחות' },
    { id: 'create_customer', label: 'יצירת לקוחות' },
    { id: 'view_agent', label: 'צפייה במשווקים' },
    { id: 'edit_agent', label: 'עריכת משווקים' },
    { id: 'view_reports', label: 'צפייה בדוחות' },
    { id: 'download_reports', label: 'הורדת דוחות' },
    { id: 'manage_permissions', label: 'ניהול הרשאות' },
    { id: 'system_settings', label: 'הגדרות מערכת' }
];

const initialRoles = {
    'Admin': {
        name: 'מנהל מערכת',
        permissions: { view_customer: true, edit_customer: true, create_customer: true, view_agent: true, edit_agent: true, view_reports: true, download_reports: true, manage_permissions: true, system_settings: true }
    },
    'Marketer': {
        name: 'משווק',
        permissions: { view_customer: true, edit_customer: false, create_customer: true, view_agent: false, edit_agent: false, view_reports: true, download_reports: false, manage_permissions: false, system_settings: false }
    },
    'Customer': {
        name: 'לקוח',
        permissions: { view_customer: false, edit_customer: false, create_customer: false, view_agent: false, edit_agent: false, view_reports: false, download_reports: false, manage_permissions: false, system_settings: false }
    },
     'Viewer': {
        name: 'צופה',
        permissions: { view_customer: true, edit_customer: false, create_customer: false, view_agent: true, edit_agent: false, view_reports: true, download_reports: false, manage_permissions: false, system_settings: false }
    }
};

export default function PermissionsAdmin() {
    const navigate = useNavigate();
    const [roles, setRoles] = useState(initialRoles);
    const [isSaving, setIsSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const handlePermissionChange = (roleKey, permissionId, value) => {
        setRoles(prev => ({
            ...prev,
            [roleKey]: {
                ...prev[roleKey],
                permissions: {
                    ...prev[roleKey].permissions,
                    [permissionId]: value
                }
            }
        }));
    };

    const handleSave = async () => {
        setIsSaving(true);
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
        setIsSaving(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const handleBack = () => {
        navigate(createPageUrl('search'));
    };

    return (
        <Layout>
            <div className="p-6">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
                                    <Key className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-800">ניהול הרשאות</h1>
                                    <p className="text-gray-600">הגדרת גישה לפעולות במערכת לפי תפקידים</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Button variant="outline" onClick={handleBack} className="gap-2">
                                    <ArrowRight className="w-4 h-4" /> חזור
                                </Button>
                                <Button onClick={handleSave} disabled={isSaving} className="gap-2">
                                    <Save className="w-4 h-4" /> {isSaving ? 'שומר...' : 'שמור שינויים'}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {saved && (
                        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6" role="alert">
                            <p className="font-bold">ההרשאות נשמרו בהצלחה!</p>
                        </div>
                    )}

                    <Card className="shadow-lg">
                        <CardHeader>
                            <CardTitle>טבלת הרשאות</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-1/4">פעולה</TableHead>
                                        {Object.values(roles).map((role, index) => (
                                            <TableHead key={index} className="text-center">{role.name}</TableHead>
                                        ))}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {permissionsConfig.map(permission => (
                                        <TableRow key={permission.id}>
                                            <TableCell className="font-medium">{permission.label}</TableCell>
                                            {Object.keys(roles).map(roleKey => (
                                                <TableCell key={roleKey} className="text-center">
                                                    <Switch
                                                        checked={roles[roleKey].permissions[permission.id]}
                                                        onCheckedChange={(value) => handlePermissionChange(roleKey, permission.id, value)}
                                                    />
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </Layout>
    );
}