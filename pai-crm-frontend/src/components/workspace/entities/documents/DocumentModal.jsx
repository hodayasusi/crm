
import React, { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UploadCloud, File as FileIcon, Loader2, X, Eye, Download, Edit } from 'lucide-react';
import { UploadFile } from '@/api/integrations';
import DocumentsService from "@/services/entities/DocumentsService";

import { validateRequired } from '@/lib/validators';

export default function DocumentModal({ isOpen, onClose, onSaveSuccess, document, entityId, entityType }) {
    const [formData, setFormData] = useState({});
    const [fileName, setFileName] = useState('');
    const [isUploading, setIsUploading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [errors, setErrors] = useState({});
    const [isPreviewing, setIsPreviewing] = useState(false);
    const fileInputRef = useRef(null);

    const initialFormData = {
        document_name: '',
        status: 'pending',
        notes: '',
        expiry_date: '',
        file_url: '',
    };

    useEffect(() => {
        if (isOpen) {
            if (document) {
                setFormData({
                    ...document,
                    expiry_date: document.expiry_date ? new Date(document.expiry_date).toISOString().split('T')[0] : '',
                });
                setFileName(document.file_url ? document.document_name || 'קובץ קיים' : '');
            } else {
                setFormData(initialFormData);
                setFileName('');
            }
            setErrors({});
            setIsUploading(false);
            setIsSaving(false);
            setIsPreviewing(false);
        }
    }, [isOpen, document]);

    const handleFieldChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };
    
    const handleFileChange = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'];
        if (!allowedTypes.includes(file.type)) {
            setErrors(prev => ({ ...prev, file: 'פורמט קובץ לא נתמך. יש להעלות PDF, JPG, או PNG.' }));
            return;
        }
        const maxSize = 10 * 1024 * 1024; // 10MB
        if (file.size > maxSize) {
            setErrors(prev => ({ ...prev, file: 'הקובץ גדול מדי. הגודל המקסימלי הוא 10MB.' }));
            return;
        }
        
        setErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors.file;
            return newErrors;
        });

        setIsUploading(true);
        try {
            const response = await UploadFile({ file });
            if (response.file_url) {
                handleFieldChange('file_url', response.file_url);
                setFileName(file.name);
            } else {
                 throw new Error('Upload failed');
            }
        } catch (err) {
            setErrors(prev => ({ ...prev, file: 'שגיאה בהעלאת הקובץ. נסה שוב.' }));
        } finally {
            setIsUploading(false);
        }
    };

    const handleDownload = () => {
        if (formData.file_url) {
            const link = document.createElement('a');
            link.href = formData.file_url;
            link.download = fileName || formData.document_name || 'document';
            link.target = '_blank';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!validateRequired(formData.document_name)) newErrors.document_name = 'שם מסמך הוא שדה חובה.';
        if (!validateRequired(formData.file_url)) newErrors.file = 'חובה להעלות קובץ.';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSaving(true);
        try {
            const dataToSave = { ...formData, entity_id: entityId, entity_type: entityType };
            await DocumentsService.save(dataToSave);
            onSaveSuccess();
        } catch (err) {
            console.error('Error saving document:', err);
            setErrors(prev => ({...prev, form: 'שגיאה בשמירת המסמך.'}));
        } finally {
            setIsSaving(false);
        }
    };

    const renderFormView = () => (
        <>
            <DialogHeader>
                <DialogTitle>{document ? 'עריכת מסמך' : 'העלאת מסמך חדש'}</DialogTitle>
                <DialogClose asChild>
                    <Button variant="ghost" size="icon" className="absolute top-4 left-4" onClick={onClose}>
                        <X className="h-4 w-4" />
                    </Button>
                </DialogClose>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
                <div className="grid gap-4 py-4">
                    <div>
                        <Label htmlFor="document_name">שם המסמך*</Label>
                        <Input id="document_name" value={formData.document_name || ''} onChange={(e) => handleFieldChange('document_name', e.target.value)} />
                        {errors.document_name && <p className="text-red-500 text-xs mt-1">{errors.document_name}</p>}
                    </div>

                    <div>
                        <Label>העלאת קובץ* (PDF, JPG, PNG עד 10MB)</Label>
                        <div
                            className="mt-1 flex justify-center items-center p-6 border-2 border-dashed rounded-md cursor-pointer hover:border-indigo-500"
                            onClick={() => !isUploading && fileInputRef.current?.click()}
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                className="hidden"
                                onChange={handleFileChange}
                                accept="application/pdf,image/jpeg,image/png"
                            />
                            {isUploading ? (
                                <div className="text-center">
                                    <Loader2 className="mx-auto h-8 w-8 animate-spin text-indigo-500" />
                                    <p className="mt-2 text-sm text-gray-600">מעלה...</p>
                                </div>
                            ) : formData.file_url ? (
                                <div className="text-center text-green-600">
                                    <FileIcon className="mx-auto h-8 w-8" />
                                    <p className="mt-2 text-sm font-medium">{fileName || formData.document_name}</p>
                                    <div className="flex gap-2 mt-2 justify-center">
                                        <Button type="button" size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); setIsPreviewing(true); }}>
                                            <Eye className="w-3 h-3 ml-1" /> תצוגה מקדימה
                                        </Button>
                                        <Button type="button" size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>
                                            <UploadCloud className="w-3 h-3 ml-1" /> החלף
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                 <div className="text-center text-gray-500">
                                    <UploadCloud className="mx-auto h-8 w-8" />
                                    <p className="mt-2 text-sm">לחץ כדי לבחור קובץ</p>
                                </div>
                            )}
                        </div>
                        {errors.file && <p className="text-red-500 text-xs mt-1">{errors.file}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                         <div>
                            <Label htmlFor="status">סטטוס</Label>
                            <Select value={formData.status || 'pending'} onValueChange={(val) => handleFieldChange('status', val)}>
                                <SelectTrigger id="status">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="approved">מאושר</SelectItem>
                                    <SelectItem value="pending">ממתין</SelectItem>
                                    <SelectItem value="rejected">נדחה</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label htmlFor="expiry_date">תאריך תפוגה</Label>
                            <Input id="expiry_date" type="date" value={formData.expiry_date || ''} onChange={(e) => handleFieldChange('expiry_date', e.target.value)} />
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="notes">הערות</Label>
                        <Input id="notes" value={formData.notes || ''} onChange={(e) => handleFieldChange('notes', e.target.value)} />
                    </div>

                     {errors.form && <p className="text-red-500 text-sm text-center">{errors.form}</p>}
                </div>
                <DialogFooter>
                    <Button type="button" variant="outline" onClick={onClose}>ביטול</Button>
                    <Button type="submit" disabled={isUploading || isSaving}>
                        {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        {document ? 'עדכן מסמך' : 'שמור מסמך'}
                    </Button>
                </DialogFooter>
            </form>
        </>
    );

    const renderPreviewView = () => {
        if (!formData.file_url) {
            return (
                <div className="flex flex-col h-full">
                    <div className="flex justify-between items-center p-4 border-b bg-gray-50">
                        <h3 className="font-semibold text-lg">
                            תצוגה מקדימה
                        </h3>
                        <div className="flex gap-2 flex-shrink-0">
                            <Button type="button" variant="default" size="sm" onClick={() => setIsPreviewing(false)}>
                                <Edit className="w-4 h-4 ml-1" /> חזור לעריכה
                            </Button>
                            <DialogClose asChild>
                                <Button variant="ghost" size="icon" onClick={onClose}>
                                    <X className="h-4 w-4" />
                                </Button>
                            </DialogClose>
                        </div>
                    </div>
                    <div className="flex-1 bg-gray-100 p-4 overflow-auto flex items-center justify-center">
                        <div className="text-center text-gray-500">
                            <FileIcon className="mx-auto h-16 w-16 mb-4 text-gray-300" />
                            <p className="text-lg font-medium mb-2">אין קבצים להצגה</p>
                            <p className="text-sm">נא להעלות קובץ כדי לראות תצוגה מקדימה</p>
                            <Button 
                                type="button" 
                                variant="outline" 
                                className="mt-4"
                                onClick={() => setIsPreviewing(false)}
                            >
                                חזור להעלאת קובץ
                            </Button>
                        </div>
                    </div>
                </div>
            );
        }

        const isImage = formData.file_url && (formData.file_url.includes('.jpg') || formData.file_url.includes('.jpeg') || formData.file_url.includes('.png'));
        
        return (
            <div className="flex flex-col h-full">
                <div className="flex justify-between items-center p-4 border-b bg-gray-50">
                    <h3 className="font-semibold text-lg truncate" title={formData.document_name}>
                        {formData.document_name || 'תצוגה מקדימה'}
                    </h3>
                    <div className="flex gap-2 flex-shrink-0">
                        <Button type="button" variant="outline" size="sm" onClick={handleDownload}>
                            <Download className="w-4 h-4 ml-1" /> הורדה
                        </Button>
                        <Button type="button" variant="default" size="sm" onClick={() => setIsPreviewing(false)}>
                            <Edit className="w-4 h-4 ml-1" /> עריכה
                        </Button>
                        <DialogClose asChild>
                            <Button variant="ghost" size="icon" onClick={onClose}>
                                <X className="h-4 w-4" />
                            </Button>
                        </DialogClose>
                    </div>
                </div>
                <div className="flex-1 bg-gray-100 p-4 overflow-auto">
                    {isImage ? (
                        <div className="flex justify-center">
                            <img 
                                src={formData.file_url} 
                                alt={formData.document_name || 'תצוגה מקדימה'}
                                className="max-w-full max-h-full object-contain"
                            />
                        </div>
                    ) : (
                        <iframe 
                            src={formData.file_url} 
                            className="w-full h-full border-0 rounded" 
                            title="תצוגה מקדימה של מסמך"
                        />
                    )}
                </div>
            </div>
        );
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
            <DialogContent dir="rtl" className={isPreviewing ? "max-w-5xl h-[90vh] p-0" : "sm:max-w-[525px]"}>
                {isPreviewing ? renderPreviewView() : renderFormView()}
            </DialogContent>
        </Dialog>
    );
}
