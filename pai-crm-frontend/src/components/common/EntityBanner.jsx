import React from 'react';
import { Button } from '@/components/ui/button';
import { XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/lib/utils';

export default function EntityBanner({ entity, entityType }) {
    const navigate = useNavigate();
    const isAgent = entityType === 'agent';
    const idValue =  entity.id_entity ;
    const entityTitle = isAgent ? 'משווק' : 'לקוח';

    const handleBackToSearch = () => {
        // This will navigate back to the search page. If the current page was opened in a new tab, the user can close it.
        navigate(createPageUrl('search'));
    };

    return (
        <div className="bg-white p-3 border-b border-gray-200 shadow-sm w-full sticky top-0 z-20">
            <div className="flex justify-between items-center max-w-full mx-auto px-4">
                <h1 className="text-lg font-semibold text-gray-800 truncate">
                    {entityTitle}: {entity.display_name} [{idValue}]
                </h1>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleBackToSearch}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 text-sm gap-1 flex-shrink-0"
                >
                    <XCircle className="w-4 h-4" />
                    חזור לחיפוש
                </Button>
            </div>
        </div>
    );
}