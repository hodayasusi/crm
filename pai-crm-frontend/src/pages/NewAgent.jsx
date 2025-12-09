
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from '@/components/ui/textarea';
import { Building, Save, ArrowRight, CheckCircle, LogOut } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/lib/utils';
import EntitiesService from '@/services/entities/EntitiesService';
import { validateIsraeliId, validateEmail, validatePhone, validateRequired } from '@/lib/validators';

// Helper functions for form submission logic
const handleAgentCreation = async (formData) => {
    const { success, result } = await EntitiesService.create(formData);
    if (!success) {
        throw new Error("Failed to create agent via API.");
    }
    return result;
};

const handleCreationError = (error) => {
    console.error('Error creating agent:', error);
    alert('אירעה שגיאה בעת יצירת המשווק. אנא נסה שוב.');
};


export default function NewAgent() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        agent_number: '',
        display_name: '',
        branch_number: '',
        birth_date: '',
        gender: '',
        id_type: 'id_card',
        id_number: '',
        id_issue_date: '',
        id_expiry_date: '',
        country: 'Israel',
        status: 'active',
        agent_type: 'Junior',
        classification: 'משווק',
        marketing_plan: 'תכנית בסיסית',
        agent_standing: 'טוב',
        marketer_name: '',
        risk_level: 2,
        username: '',
        documents_uploaded: false,
        is_locked: false,
        closed_at: '',
        phone: '',
        email: '',
        commission_rate: 8.0,
        hire_date: new Date().toISOString().split('T')[0],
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

            // Auto-generate agent number
            if ((field === 'first_name' || field === 'last_name') && !prev.agent_number) {
                if (updated.first_name && updated.last_name) {
                    const randomNum = Math.floor(500 + Math.random() * 500);
                    updated.agent_number = `A-${randomNum}`;
                }
            }
            return updated;
        });
        // Clear error for the current field if it exists
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
        }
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
            // Scroll to the first error if validation fails
            const firstErrorField = Object.keys(errors)[0];
            if (firstErrorField) {
                const element = document.querySelector(`[name="${firstErrorField}"], [data-field="${firstErrorField}"]`);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
            return;
        }
        setIsSubmitting(true);
        try {
            await handleAgentCreation(formData);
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
                        <h2 className="text-3xl font-bold text-green-800 mb-4">משווק נוצר בהצלחה!</h2>
                        <p className="text-green-600 mb-6">המשווק {formData.first_name} {formData.last_name} נוסף למערכת</p>
                        <div className="flex gap-4 justify-center">
                            <Button onClick={handleBack} variant="outline">
                                חזור לחיפוש
                            </Button>
                            <Button onClick={() => window.location.reload()}>
                                יצירת משווק נוסף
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
                                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                                    <Building className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-800">יצירת משווק חדש</h1>
                                    <p className="text-gray-600">הוסף משווק חדש למערכת עם פרטים מלאים</p>
                                </div>
                            </div>
                            <LogoutButton />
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
                                            name="first_name" // Added name attribute for potential scrolling to error
                                            value={formData.first_name}
                                            onChange={(e) => handleInputChange('first_name', e.target.value)}
                                        />
                                        {errors.first_name && <p className="text-red-500 text-xs mt-1">{errors.first_name}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">שם משפחה *</label>
                                        <Input
                                            name="last_name" // Added name attribute for potential scrolling to error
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
                                        <label className="block text-sm font-medium mb-2">מספר משווק *</label>
                                        <Input
                                            value={formData.agent_number}
                                            onChange={(e) => handleInputChange('agent_number', e.target.value)}
                                            placeholder="יתמלא אוטומטית"
                                            readOnly
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">מספר סניף</label>
                                        <Input
                                            value={formData.branch_number}
                                            onChange={(e) => handleInputChange('branch_number', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">מספר זהות *</label>
                                        <Input
                                            name="id_number" // Added name attribute for potential scrolling to error
                                            value={formData.id_number}
                                            onChange={(e) => handleInputChange('id_number', e.target.value)}
                                        />
                                        {errors.id_number && <p className="text-red-500 text-xs mt-1">{errors.id_number}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">מגדר</label>
                                        <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                                            <SelectTrigger data-field="gender"> {/* Added data-field for potential scrolling to error */}
                                                <SelectValue placeholder="בחר מגדר" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="male">זכר</SelectItem>
                                                <SelectItem value="female">נקבה</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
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
                                            <SelectTrigger data-field="id_type"> {/* Added data-field for potential scrolling to error */}
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="id_card">תעודת זהות</SelectItem>
                                                <SelectItem value="passport">דרכון</SelectItem>
                                            </SelectContent>
                                        </Select>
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
                                            name="phone" // Added name attribute for potential scrolling to error
                                            value={formData.phone}
                                            onChange={(e) => handleInputChange('phone', e.target.value)}
                                        />
                                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">אימייל</label>
                                        <Input
                                            name="email" // Added name attribute for potential scrolling to error
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => handleInputChange('email', e.target.value)}
                                        />
                                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                    </div>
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
                                        <label className="block text-sm font-medium mb-2">סוג משווק</label>
                                        <Select value={formData.agent_type} onValueChange={(value) => handleInputChange('agent_type', value)}>
                                            <SelectTrigger data-field="agent_type"> {/* Added data-field for potential scrolling to error */}
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Senior">בכיר</SelectItem>
                                                <SelectItem value="Junior">זוטר</SelectItem>
                                                <SelectItem value="Manager">מנהל</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">סיווג</label>
                                        <Select value={formData.classification} onValueChange={(value) => handleInputChange('classification', value)}>
                                            <SelectTrigger data-field="classification"> {/* Added data-field for potential scrolling to error */}
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="מנהל">מנהל</SelectItem>
                                                <SelectItem value="משווק">משווק</SelectItem>
                                            </SelectContent>
                                        </Select>  
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">מעמד משווק</label>
                                        <Select value={formData.agent_standing} onValueChange={(value) => handleInputChange('agent_standing', value)}>
                                            <SelectTrigger data-field="agent_standing"> {/* Added data-field for potential scrolling to error */}
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="מעולה">מעולה</SelectItem>
                                                <SelectItem value="טוב">טוב</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">אחוז עמלה (%)</label>
                                        <Input
                                            name="commission_rate" // Added name attribute for potential scrolling to error
                                            type="number"
                                            step="0.1"
                                            min="0"
                                            max="100"
                                            value={formData.commission_rate}
                                            onChange={(e) => handleInputChange('commission_rate', parseFloat(e.target.value))}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">תאריך התחלת עבודה</label>
                                        <Input
                                            name="hire_date" // Added name attribute for potential scrolling to error
                                            type="date"
                                            value={formData.hire_date}
                                            onChange={(e) => handleInputChange('hire_date', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">הערות</label>
                                    <Textarea
                                        name="notes" // Added name attribute for potential scrolling to error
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
                                        צור משווק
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
