import React from 'react';
import PageTitle from '../components/PageTitle';
import { Button } from '../components/ui/Button';
import { useApi } from '../hooks/useApi';
import { getTemplate } from '../services/api';
import { Spinner } from '../components/ui/Spinner';
import { TemplateLine, LineType } from '../types';
import { GripVertical } from '../components/icons/GripVertical';
import { PlusCircle } from '../components/icons/PlusCircle';

const getLineTypeLabel = (type: LineType) => {
    switch (type) {
        case LineType.GROUP: return 'Group';
        case LineType.LINE: return 'Line Item';
        case LineType.SUBTOTAL: return 'Subtotal';
        case LineType.FORMULA: return 'Formula';
        default: return '';
    }
};

const TemplateLineItem: React.FC<{ line: TemplateLine, level: number }> = ({ line, level }) => {
    return (
        <div className="flex flex-col">
            <div
                className="flex items-center bg-white hover:bg-gray-50 border-b"
                style={{ paddingLeft: `${level * 2}rem` }}
            >
                <div className="p-3 cursor-grab text-gray-400">
                    <GripVertical className="w-5 h-5" />
                </div>
                <div className="flex-grow p-3">
                    <p className="font-medium">{line.display_name}</p>
                    <p className="text-sm text-gray-500">Code: {line.code} | Type: {getLineTypeLabel(line.line_type)}</p>
                </div>
                <div className="p-3">
                    <Button variant="ghost" size="sm">Edit</Button>
                </div>
            </div>
            {line.children && line.children.map(child => (
                <TemplateLineItem key={child.id} line={child} level={level + 1} />
            ))}
        </div>
    );
};

const TemplateEditor: React.FC = () => {
    const { data: template, status } = useApi(getTemplate);

    return (
        <>
            <PageTitle
                title="Statement Template Editor"
                subtitle="Drag and drop to reorder lines, add new items, and map accounts."
                actions={
                    <div className="flex space-x-2">
                        <Button>
                            <PlusCircle className="w-4 h-4 mr-2" />
                            Add Line
                        </Button>
                        <Button variant="default">Save Template</Button>
                    </div>
                }
            />

            <div className="flex gap-8">
                <div className="w-full lg:w-3/4">
                    <div className="border rounded-lg overflow-hidden">
                        <div className="bg-gray-50 p-3 font-semibold border-b">
                            Income Statement Structure
                        </div>
                        {status === 'loading' && <div className="flex justify-center items-center h-64"><Spinner className="w-8 h-8"/></div>}
                        {status === 'error' && <div className="text-center text-red-500 py-8">Failed to load template.</div>}
                        {status === 'success' && template?.map(line => (
                            <TemplateLineItem key={line.id} line={line} level={0} />
                        ))}
                    </div>
                </div>
                {/* Placeholder for account mapping panel */}
                <div className="hidden lg:block w-1/4">
                     <div className="p-4 border rounded-lg bg-gray-50 sticky top-24">
                        <h4 className="font-semibold mb-2">Account Mapping</h4>
                        <p className="text-sm text-gray-600">Select a line item on the left to map accounts to it.</p>
                        {/* More UI would go here */}
                    </div>
                </div>
            </div>
        </>
    );
};

export default TemplateEditor;
