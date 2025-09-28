import React from 'react';
import PageTitle from '../components/PageTitle';
import { Button } from '../components/ui/Button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Input } from '../components/ui/Input';
import { useApi } from '../hooks/useApi';
import { getBudgetData } from '../services/api';
import { Spinner } from '../components/ui/Spinner';
import { BudgetEntry } from '../types';
import { FISCAL_MONTH_LABELS } from '../constants';
// FIX: The Download icon was being imported from the FileUp component's file. It has its own file.
import { FileUp } from '../components/icons/FileUp';
import { Download } from '../components/icons/Download';

const BudgetEditor: React.FC = () => {
    const { data, status } = useApi(getBudgetData);

    return (
        <>
            <PageTitle
                title="Budget Editor"
                subtitle="Manage budgets by account and subitem for Fiscal Year 2025."
                actions={
                    <div className="flex space-x-2">
                        <Button variant="outline">
                            <FileUp className="w-4 h-4 mr-2" />
                            Import CSV
                        </Button>
                        <Button variant="outline">
                            <Download className="w-4 h-4 mr-2" />
                            Export CSV
                        </Button>
                    </div>
                }
            />
            <div className="border rounded-lg overflow-hidden">
                <Table>
                    <TableHeader className="bg-muted/50">
                        <TableRow>
                            <TableHead className="sticky left-0 bg-muted/50 z-10 w-1/4">Account</TableHead>
                            <TableHead className="sticky left-1/4 bg-muted/50 z-10 w-1/6">Subitem</TableHead>
                            {FISCAL_MONTH_LABELS.map(month => <TableHead key={month} className="text-right">{month}</TableHead>)}
                            <TableHead className="text-right font-bold">Total</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {status === 'loading' && <tr><td colSpan={15}><div className="flex justify-center items-center h-64"><Spinner className="w-8 h-8"/></div></td></tr>}
                        {status === 'error' && <tr><td colSpan={15} className="text-center text-red-500 py-8">Failed to load budget data.</td></tr>}
                        {status === 'success' && data?.map((entry: BudgetEntry) => (
                            <TableRow key={entry.id}>
                                <TableCell className="sticky left-0 bg-white dark:bg-gray-900 font-medium">
                                    {entry.account_number} - {entry.account_name}
                                </TableCell>
                                <TableCell className="sticky left-1/4 bg-white dark:bg-gray-900">{entry.subitem_name}</TableCell>
                                {FISCAL_MONTH_LABELS.map(month => (
                                    <TableCell key={month}>
                                        <Input
                                            type="number"
                                            className="text-right w-28"
                                            defaultValue={entry.months[month] || 0}
                                        />
                                    </TableCell>
                                ))}
                                <TableCell className="text-right font-bold">
                                    {new Intl.NumberFormat('en-US').format(entry.total)}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </>
    );
};

export default BudgetEditor;
