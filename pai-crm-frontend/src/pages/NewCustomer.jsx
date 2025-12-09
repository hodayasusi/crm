
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from '@/components/ui/textarea';
import { UserPlus, Save, ArrowRight, CheckCircle, LogOut } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/lib/utils';
import EntitiesService from '@/services/entities/EntitiesService';

import { validateIsraeliId, validateEmail, validatePhone, validateRequired } from '@/lib/validators';

// Helper functions for form submission logic
const handleCustomerCreation = async (formData) => {
    const { success, result } = await EntitiesService.create(formData);
    if (!success) {
        throw new Error("Failed to create customer via API.");
    }
    return result;
};

const handleCreationError = (error) => {
    console.error('Error creating customer:', error);
    alert('אירעה שגיאה בעת יצירת הלקוח. אנא נסה שוב.');
};


export default function NewCustomer() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        display_name: '',
        id_number: '',
        internal_id: '',
        gender: '',
        birth_date: '',
        id_type: 'id_card',
        country: 'Israel',
        id_issue_date: '',
        id_expiry_date: '',
        status: 'active',
        customer_type: 'Private',
        classification: 'רגיל',
        customer_standing: 'טוב',
        marketer_name: '',
        identifier_name: '',
        marketing_plan: 'תכנית בסיסית',
        username: '',
        is_locked: false,
        risk_level: 2,
        phone: '',
        email: '',
        address: '',
        registration_date: new Date().toISOString().split('T')[0],
        closing_date: '',
        documents_uploaded: false,
        last_editor: 'מנהל המערכת',
        notes: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [errors, setErrors] = useState({});

    const handleInputChange = (field, value) => {
        setFormData(prev => {
            const updated = { ...prev, [field]: value };
            // Auto-generate display name
            if (field === 'first_name' || field === 'last_name') {
                updated.display_name = `${updated.first_name} ${updated.last_name}`.trim();
            }
            // Auto-generate internal ID
            if (field === 'first_name' || field === 'last_name') {
                const firstInitial = updated.first_name.charAt(0).toUpperCase();
                const lastInitial = updated.last_name.charAt(0).toUpperCase();
                const initials = `${firstInitial}${lastInitial}`;
                const randomNum = Math.floor(1000 + Math.random() * 9000);
                updated.internal_id = `C-${initials}${randomNum}`;
            }
            return updated;
        });
        // Clear error for the current field when it changes
        setErrors(prevErrors => {
            const newErrors = { ...prevErrors };
            delete newErrors[field];
            return newErrors;
        });
    };

    const validateForm = () => {
        const newErrors = {};
        if (!validateRequired(formData.first_name)) newErrors.first_name = 'שדה שם פרטי הוא חובה.';
        if (!validateRequired(formData.last_name)) newErrors.last_name = 'שדה שם משפחה הוא חובה.';
        if (!validateRequired(formData.id_number)) {
            newErrors.id_number = 'שדה מספר זהות הוא חובה.';
        } else if (!validateIsraeliId(formData.id_number)) {
            newErrors.id_number = 'מספר זהות חייב להכיל 9 ספרות.';
        }
        if (formData.email && !validateEmail(formData.email)) newErrors.email = 'נא להזין כתובת מייל תקינה.';
        if (formData.phone && !validatePhone(formData.phone)) newErrors.phone = 'טלפון נייד חייב להתחיל ב-05 ולהכיל 10 ספרות.';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }
        setIsSubmitting(true);
        try {
            await handleCustomerCreation(formData);
            setSuccess(true);
        } catch (error) {
            handleCreationError(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleBack = () => {
        navigate(createPageUrl('search'));
    };

    const handleLogout = () => {
        authStore.clear();
        sessionStorage.removeItem('pai_token');
        navigate('/SignIn');
    };

    if (success) {
        return (
            <Layout>
                <div className="flex items-center justify-center p-6 h-full">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center"
                    >
                        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="w-10 h-10 text-white" />
                        </div>
                        <h2 className="text-3xl font-bold text-green-800 mb-4">לקוח נוצר בהצלחה!</h2>
                        <p className="text-green-600 mb-6">הלקוח {formData.first_name} {formData.last_name} נוסף למערכת</p>
                        <div className="flex gap-4 justify-center">
                            <Button onClick={handleBack} variant="outline">
                                חזור לחיפוש
                            </Button>
                            <Button onClick={() => window.location.reload()}>
                                יצירת לקוח נוסף
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="p-6">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                                    <UserPlus className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-800">יצירת לקוח חדש</h1>
                                    <p className="text-gray-600">הוסף לקוח חדש למערכת עם פרטים מלאים</p>
                                </div>
                            </div>
                            <LogoutButton />
                            <div className="flex items-center gap-4">
                                <Button variant="outline" onClick={handleLogout} className="gap-2">
                                    <LogOut className="w-4 h-4" /> התנתק
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={handleBack}
                                    className="gap-2"
                                >
                                    <ArrowRight className="w-4 h-4" />
                                    חזור
                                </Button>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Personal Information */}
                        <Card className="shadow-lg">
                            <CardHeader>
                                <CardTitle>פרטים אישיים</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">שם פרטי *</label>
                                        <Input
                                            value={formData.first_name}
                                            onChange={(e) => handleInputChange('first_name', e.target.value)}
                                        />
                                        {errors.first_name && <p className="text-red-500 text-xs mt-1">{errors.first_name}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">שם משפחה *</label>
                                        <Input
                                            value={formData.last_name}
                                            onChange={(e) => handleInputChange('last_name', e.target.value)}
                                        />
                                        {errors.last_name && <p className="text-red-500 text-xs mt-1">{errors.last_name}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">שם לתצוגה</label>
                                        <Input
                                            value={formData.display_name}
                                            onChange={(e) => handleInputChange('display_name', e.target.value)}
                                            placeholder="יתמלא אוטומטית"
                                            readOnly
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">מספר זהות *</label>
                                        <Input
                                            value={formData.id_number}
                                            onChange={(e) => handleInputChange('id_number', e.target.value)}
                                        />
                                        {errors.id_number && <p className="text-red-500 text-xs mt-1">{errors.id_number}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">מזהה פנימי</label>
                                        <Input
                                            value={formData.internal_id}
                                            onChange={(e) => handleInputChange('internal_id', e.target.value)}
                                            placeholder="יתמלא אוטומטית"
                                            readOnly
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">מגדר</label>
                                        <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="בחר מגדר" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="male">זכר</SelectItem>
                                                <SelectItem value="female">נקבה</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">תאריך לידה</label>
                                        <Input
                                            type="date"
                                            value={formData.birth_date}
                                            onChange={(e) => handleInputChange('birth_date', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">סוג מזהה</label>
                                        <Select value={formData.id_type} onValueChange={(value) => handleInputChange('id_type', value)}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="id_card">תעודת זהות</SelectItem>
                                                <SelectItem value="passport">דרכון</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">מדינה</label>
                                        <Input
                                            value={formData.country}
                                            onChange={(e) => handleInputChange('country', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Contact Information */}
                        <Card className="shadow-lg">
                            <CardHeader>
                                <CardTitle>פרטי יצירת קשר</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">טלפון</label>
                                        <Input
                                            value={formData.phone}
                                            onChange={(e) => handleInputChange('phone', e.target.value)}
                                        />
                                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">אימייל</label>
                                        <Input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => handleInputChange('email', e.target.value)}
                                        />
                                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">כתובת</label>
                                    <Textarea
                                        value={formData.address}
                                        onChange={(e) => handleInputChange('address', e.target.value)}
                                        rows={3}
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Business Information */}
                        <Card className="shadow-lg">
                            <CardHeader>
                                <CardTitle>מידע עסקי</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">סוג לקוח</label>
                                        <Select value={formData.customer_type} onValueChange={(value) => handleInputChange('customer_type', value)}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Private">פרטי</SelectItem>
                                                <SelectItem value="Business">עסקי</SelectItem>
                                                <SelectItem value="Corporate">תאגיד</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">סיווג</label>
                                        <Select value={formData.classification} onValueChange={(value) => handleInputChange('classification', value)}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="רגיל">רגיל</SelectItem>
                                                <SelectItem value="VIP">VIP</SelectItem>
                                                <SelectItem value="חדש">חדש</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">מעמד לקוח</label>
                                        <Select value={formData.customer_standing} onValueChange={(value) => handleInputChange('customer_standing', value)}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="מצוין">מצוין</SelectItem>
                                                <SelectItem value="טוב">טוב</SelectItem>
                                                <SelectItem value="בעייתי">בעייתי</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">משווק מוקצה</label>
                                        <Input
                                            value={formData.marketer_name}
                                            onChange={(e) => handleInputChange('marketer_name', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">מזהה</label>
                                        <Input
                                            value={formData.identifier_name}
                                            onChange={(e) => handleInputChange('identifier_name', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">הערות</label>
                                    <Textarea
                                        value={formData.notes}
                                        onChange={(e) => handleInputChange('notes', e.target.value)}
                                        rows={3}
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        <div className="flex justify-end gap-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleBack}
                            >
                                ביטול
                            </Button>
                            <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
                                {isSubmitting ? (
                                    <>
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                            className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                                        />
                                        יוצר...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4 mr-2" />
                                        צור לקוח
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
