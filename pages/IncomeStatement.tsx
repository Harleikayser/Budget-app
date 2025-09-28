import React, { useState } from 'react';
import PageTitle from '../components/PageTitle';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { useApi } from '../hooks/useApi';
import { getStatementData, getDrilldownData } from '../services/api';
import { Spinner } from '../components/ui/Spinner';
import { Download } from '../components/icons/Download';
import { LineType, StatementLine, GLTransaction, BudgetDetail } from '../types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Dialog } from '../components/ui/Dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/Tabs';
import { FISCAL_MONTH_LABELS } from '../constants';

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(value);
};

const formatPercent = (value: number | null) => {
    if (value === null) return '—';
    return `${value.toFixed(1)}%`;
};

const StatementRow: React.FC<{ line: StatementLine, onClick: () => void }> = ({ line, onClick }) => {
    const isGroup = line.line_type === LineType.GROUP;
    const isTotal = line.line_type === LineType.SUBTOTAL || line.line_type === LineType.FORMULA;
    const isClickable = line.line_type === LineType.LINE || line.line_type === LineType.GROUP;

    const rowClasses = `
        ${isTotal ? 'font-bold border-t-2 border-gray-300' : ''}
        ${line.level > 0 && isTotal ? 'bg-gray-50' : ''}
        ${isClickable ? 'cursor-pointer hover:bg-accent' : ''}
    `;

    return (
        <TableRow className={rowClasses} onClick={isClickable ? onClick : undefined}>
            <TableCell style={{ paddingLeft: `${line.level * 1.5 + 1}rem` }}>{line.display_name}</TableCell>
            <TableCell className="text-right">{formatCurrency(line.ytd)}</TableCell>
            <TableCell className="text-right">{formatCurrency(line.budget)}</TableCell>
            <TableCell className={`text-right ${line.variance < 0 ? 'text-red-600' : 'text-green-600'}`}>{formatCurrency(line.variance)}</TableCell>
            <TableCell className={`text-right ${line.variance < 0 ? 'text-red-600' : 'text-green-600'}`}>{formatPercent(line.variance_percent)}</TableCell>
            <TableCell className="text-right">{formatCurrency(line.prior_year_ytd)}</TableCell>
            <TableCell className={`text-right ${line.yoy_percent !== null && line.yoy_percent < 0 ? 'text-red-600' : 'text-green-600'}`}>{formatPercent(line.yoy_percent)}</TableCell>
        </TableRow>
    );
};

const DrilldownContent: React.FC<{ line: StatementLine }> = ({ line }) => {
    const { data, status } = useApi(getDrilldownData, line.id);
    
    if (status === 'loading') return <div className="flex justify-center items-center h-40"><Spinner /></div>;
    if (status === 'error' || !data) return <div>Error loading details.</div>;

    return (
        <Tabs defaultValue="actuals">
            <TabsList>
                <TabsTrigger value="actuals">Actuals</TabsTrigger>
                <TabsTrigger value="budget">Budget Breakdown</TabsTrigger>
            </TabsList>
            <TabsContent value="actuals">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Doc No</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.actuals.map((tx: GLTransaction) => (
                            <TableRow key={tx.id}>
                                <TableCell>{tx.date}</TableCell>
                                <TableCell>{tx.doc_no}</TableCell>
                                <TableCell>{tx.description}</TableCell>
                                <TableCell className="text-right">{formatCurrency(tx.amount_signed)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TabsContent>
            <TabsContent value="budget">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Account</TableHead>
                            <TableHead>Subitem</TableHead>
                            {FISCAL_MONTH_LABELS.slice(0, 4).map(m => <TableHead key={m} className="text-right">{m}</TableHead>)}
                            <TableHead className="text-right font-bold">YTD Total</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.budget.map((item: BudgetDetail, index: number) => (
                             <TableRow key={index}>
                                <TableCell>{item.account_number}</TableCell>
                                <TableCell>{item.subitem_name}</TableCell>
                                {item.monthly_amounts.map((amount, i) => <TableCell key={i} className="text-right">{formatCurrency(amount)}</TableCell>)}
                                <TableCell className="text-right font-bold">{formatCurrency(item.total)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TabsContent>
        </Tabs>
    );
};

const IncomeStatement: React.FC = () => {
  const { data, status } = useApi(getStatementData);
  const [drilldownLine, setDrilldownLine] = useState<StatementLine | null>(null);

  const handleRowClick = (line: StatementLine) => {
    setDrilldownLine(line);
  };

  return (
    <>
      <PageTitle
        title="Income Statement"
        subtitle="Comparing Actuals vs. Budget and Prior Year"
        actions={
          <div className="flex space-x-2">
            <Select>
                <option>FY 2025</option>
                <option>FY 2024</option>
            </Select>
            <Select defaultValue="YTD">
                <option>YTD</option>
                <option>February</option>
                <option>January</option>
            </Select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        }
      />

        <div className="border rounded-lg overflow-hidden">
            <Table>
                <TableHeader className="bg-muted/50">
                    <TableRow>
                        <TableHead className="w-2/5">Account</TableHead>
                        <TableHead className="text-right">YTD</TableHead>
                        <TableHead className="text-right">Budget YTD</TableHead>
                        <TableHead className="text-right">Variance</TableHead>
                        <TableHead className="text-right">Variance %</TableHead>
                        <TableHead className="text-right">Prior Year YTD</TableHead>
                        <TableHead className="text-right">YoY %</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {status === 'loading' && <tr><td colSpan={7}><div className="flex justify-center items-center h-64"><Spinner className="w-8 h-8"/></div></td></tr>}
                    {status === 'error' && <tr><td colSpan={7} className="text-center text-red-500 py-8">Failed to load statement data.</td></tr>}
                    {status === 'success' && data?.map(line => (
                        <StatementRow key={line.id} line={line} onClick={() => handleRowClick(line)} />
                    ))}
                </TableBody>
            </Table>
        </div>
      
      {drilldownLine && (
        <Dialog isOpen={!!drilldownLine} onClose={() => setDrilldownLine(null)} title={`Drilldown: ${drilldownLine.display_name}`}>
            <DrilldownContent line={drilldownLine} />
        </Dialog>
      )}
    </>
  );
};

export default IncomeStatement;
