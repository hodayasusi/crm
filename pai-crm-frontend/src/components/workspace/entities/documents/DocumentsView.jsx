import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, FileText, Download, Upload, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';import DocumentsService from "@/services/entities/DocumentsService";

import DocumentModal from './DocumentModal';
import EntityBanner from '@/components/common/EntityBanner';

const getStatusBadge = (status) => {
    const config = {
        'approved': { color: 'bg-green-100 text-green-800', text: 'מאושר' },
        'pending': { color: 'bg-yellow-100 text-yellow-800', text: 'ממתין' },
        'rejected': { color: 'bg-red-100 text-red-800', text: 'נדחה' }
    };
    const statusConfig = config[status] || { color: 'bg-gray-100 text-gray-800', text: 'לא ידוע' };
    return <Badge className={statusConfig.color}>{statusConfig.text}</Badge>;
};

export default function DocumentsView({ entity, entityType }) {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDocument, setEditingDocument] = useState(null);

    const fetchDocuments = async () => {
        if (!entity?.id) return;
        setLoading(true);
        const { success, results } = await DocumentsService.getForEntity(entity.id, entityType);
        if (success) {
            setDocuments(results.sort((a, b) => new Date(b.upload_date) - new Date(a.upload_date)));
        }
        setLoading(false);
    };

    useEffect(() => {
        if(entity?.id && entityType) {
            fetchDocuments();
        }
    }, [entity?.id, entityType]);

    const handleAddNew = () => {
        setEditingDocument(null);
        setIsModalOpen(true);
    };

    const handleEdit = (doc) => {
        setEditingDocument(doc);
        setIsModalOpen(true);
    };

    const handleDelete = async (docId) => {
        if (window.confirm('האם אתה בטוח שברצונך למחוק מסמך זה?')) {
            await DocumentsService.delete(docId);
            fetchDocuments();
        }
    };
    
    const handleSaveSuccess = () => {
        fetchDocuments();
        setIsModalOpen(false);
    };

    return (
        <div className="h-full flex flex-col bg-gray-50">
            <EntityBanner entity={entity} entityType={entityType} />
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="w-5 h-5" />
                            מסמכים
                        </CardTitle>
                        <Button onClick={handleAddNew} className="gap-2">
                            <Upload className="w-4 h-4" />
                            העלה מסמך
                        </Button>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-8 flex justify-center items-center">
                                <Loader2 className="w-6 h-6 animate-spin text-gray-500 mr-2" />
                                טוען מסמכים...
                            </div>
                        ) : documents.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">אין מסמכים במערכת.</div>
                        ) : (
                            <div className="space-y-4">
                                {documents.map(doc => (
                                    <div key={doc.id} className="border rounded-lg p-4 bg-white shadow-sm flex justify-between items-center flex-wrap gap-2">
                                        <div className="flex-grow">
                                            <h4 className="font-semibold">{doc.document_name}</h4>
                                            <div className="flex items-center gap-4 mt-1 text-sm text-gray-600 flex-wrap">
                                                {getStatusBadge(doc.status)}
                                                <span>הועלה: {new Date(doc.upload_date).toLocaleDateString('he-IL')}</span>
                                                {doc.expiry_date && <span>תוקף: {new Date(doc.expiry_date).toLocaleDateString('he-IL')}</span>}
                                            </div>
                                        </div>
                                        <div className="flex gap-2 flex-shrink-0">
                                            <Button asChild variant="outline" size="sm">
                                                <a href={doc.file_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                                                    <Download className="w-4 h-4" /> הורד
                                                </a>
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(doc)}>
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleDelete(doc.id)} className="text-red-500 hover:text-red-600">
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {isModalOpen && (
                    <DocumentModal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        onSaveSuccess={handleSaveSuccess}
                        document={editingDocument}
                        entityId={entity.id}
                        entityType={entityType}
                    />
                )}
            </div>
        </div>
    );
}