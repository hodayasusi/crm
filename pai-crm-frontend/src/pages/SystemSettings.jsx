
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Shield, Users, Database, Bell, Lock, Save, ArrowRight } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/lib/utils';

export default function SystemSettings() {
    const navigate = useNavigate();
    const [settings, setSettings] = useState({
        security: {
            twoFactorAuth: true,
            sessionTimeout: 30,
            passwordExpiry: 90,
            maxLoginAttempts: 5
        },
        notifications: {
            emailNotifications: true,
            smsNotifications: false,
            systemAlerts: true,
            reportNotifications: true
        },
        system: {
            backupFrequency: 'daily',
            logRetention: 365,
            maintenanceMode: false,
            debugMode: false
        }
    });

    const [isSaving, setIsSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const handleSave = async () => {
        setIsSaving(true);
        // Simulate an API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsSaving(false);
        setSaved(true);
        // Hide saved message after 3 seconds
        setTimeout(() => setSaved(false), 3000);
    };

    const updateSetting = (category, key, value) => {
        setSettings(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [key]: value
            }
        }));
    };

    // Updated handleBack function to navigate directly to '/Search'
    const handleBack = () => {
        navigate(createPageUrl('search'));
    };

    return (
        <Layout>
            <div className="p-6">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl flex items-center justify-center">
                                    <Shield className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-800">הגדרות מערכת</h1>
                                    <p className="text-gray-600">ניהול הגדרות אבטחה, הרשאות וקונפיגורציית המערכת</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <Button variant="outline" onClick={handleBack} className="gap-2">
                                    <ArrowRight className="w-4 h-4" /> חזור
                                </Button>
                                <Button onClick={handleSave} disabled={isSaving}>
                                    {isSaving ? (
                                        <>מעדכן...</>
                                    ) : (
                                        <>
                                            <Save className="w-4 h-4 mr-2" />
                                            שמור שינויים
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {saved && (
                        <Alert className="mb-6 bg-green-50 border-green-200">
                            <AlertDescription className="text-green-700">
                                ההגדרות נשמרו בהצלחה!
                            </AlertDescription>
                        </Alert>
                    )}

                    <Tabs defaultValue="security" className="space-y-6">
                        <TabsList className="grid w-full grid-cols-4">
                            <TabsTrigger value="security" className="flex items-center gap-2">
                                <Shield className="w-4 h-4" />
                                אבטחה
                            </TabsTrigger>
                            <TabsTrigger value="users" className="flex items-center gap-2">
                                <Users className="w-4 h-4" />
                                משתמשים
                            </TabsTrigger>
                            <TabsTrigger value="system" className="flex items-center gap-2">
                                <Database className="w-4 h-4" />
                                מערכת
                            </TabsTrigger>
                            <TabsTrigger value="notifications" className="flex items-center gap-2">
                                <Bell className="w-4 h-4" />
                                התרעות
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="security">
                            <Card className="shadow-lg">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Lock className="w-5 h-5" />
                                        הגדרות אבטחה
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="font-semibold">אימות דו-שלבי</h4>
                                            <p className="text-sm text-gray-600">הפעלת אימות דו-שלבי לכל המשתמשים</p>
                                        </div>
                                        <Switch 
                                            checked={settings.security.twoFactorAuth}
                                            onCheckedChange={(value) => updateSetting('security', 'twoFactorAuth', value)}
                                        />
                                    </div>
                                    
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium">זמן פג תוקף סשן (דקות)</label>
                                        <Input 
                                            type="number"
                                            value={settings.security.sessionTimeout}
                                            onChange={(e) => updateSetting('security', 'sessionTimeout', parseInt(e.target.value))}
                                            className="w-32"
                                        />
                                    </div>
                                    
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium">תפוגת סיסמה (ימים)</label>
                                        <Input 
                                            type="number"
                                            value={settings.security.passwordExpiry}
                                            onChange={(e) => updateSetting('security', 'passwordExpiry', parseInt(e.target.value))}
                                            className="w-32"
                                        />
                                    </div>
                                    
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium">מספר ניסיונות כניסה מקסימלי</label>
                                        <Input 
                                            type="number"
                                            value={settings.security.maxLoginAttempts}
                                            onChange={(e) => updateSetting('security', 'maxLoginAttempts', parseInt(e.target.value))}
                                            className="w-32"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="users">
                            <Card className="shadow-lg">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Users className="w-5 h-5" />
                                        ניהול משתמשים והרשאות
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        <Card className="p-4">
                                            <h4 className="font-semibold mb-2">מנהלי מערכת</h4>
                                            <p className="text-2xl font-bold text-blue-600 mb-2">3</p>
                                            <p className="text-sm text-gray-600">הרשאות מלאות</p>
                                        </Card>
                                        <Card className="p-4">
                                            <h4 className="font-semibold mb-2">משתמשים רגילים</h4>
                                            <p className="text-2xl font-bold text-green-600 mb-2">28</p>
                                            <p className="text-sm text-gray-600">הרשאות מוגבלות</p>
                                        </Card>
                                        <Card className="p-4">
                                            <h4 className="font-semibold mb-2">משתמשים חסומים</h4>
                                            <p className="text-2xl font-bold text-red-600 mb-2">2</p>
                                            <p className="text-sm text-gray-600">ללא גישה</p>
                                        </Card>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="system">
                            <Card className="shadow-lg">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Database className="w-5 h-5" />
                                        הגדרות מערכת
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="font-semibold">מצב תחזוקה</h4>
                                            <p className="text-sm text-gray-600">הפעלת מצב תחזוקה - המערכת תהיה לא זמינה למשתמשים</p>
                                        </div>
                                        <Switch 
                                            checked={settings.system.maintenanceMode}
                                            onCheckedChange={(value) => updateSetting('system', 'maintenanceMode', value)}
                                        />
                                    </div>
                                    
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="font-semibold">מצב דיבאג</h4>
                                            <p className="text-sm text-gray-600">הפעלת לוגים מפורטים לפתרון בעיות</p>
                                        </div>
                                        <Switch 
                                            checked={settings.system.debugMode}
                                            onCheckedChange={(value) => updateSetting('system', 'debugMode', value)}
                                        />
                                    </div>
                                    
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium">תקופת שמירת לוגים (ימים)</label>
                                        <Input 
                                            type="number"
                                            value={settings.system.logRetention}
                                            onChange={(e) => updateSetting('system', 'logRetention', parseInt(e.target.value))}
                                            className="w-32"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="notifications">
                            <Card className="shadow-lg">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Bell className="w-5 h-5" />
                                        הגדרות התרעות
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="font-semibold">התרעות אימייל</h4>
                                            <p className="text-sm text-gray-600">שליחת התרעות באמצעות אימייל</p>
                                        </div>
                                        <Switch 
                                            checked={settings.notifications.emailNotifications}
                                            onCheckedChange={(value) => updateSetting('notifications', 'emailNotifications', value)}
                                        />
                                    </div>
                                    
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="font-semibold">התרעות SMS</h4>
                                            <p className="text-sm text-gray-600">שליחת התרעות באמצעות הודעות טקסט</p>
                                        </div>
                                        <Switch 
                                            checked={settings.notifications.smsNotifications}
                                            onCheckedChange={(value) => updateSetting('notifications', 'smsNotifications', value)}
                                        />
                                    </div>
                                    
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="font-semibold">התרעות מערכת</h4>
                                            <p className="text-sm text-gray-600">התרעות על שגיאות ובעיות במערכת</p>
                                        </div>
                                        <Switch 
                                            checked={settings.notifications.systemAlerts}
                                            onCheckedChange={(value) => updateSetting('notifications', 'systemAlerts', value)}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </Layout>
    );
}
