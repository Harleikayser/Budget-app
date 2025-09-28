import { DashboardData, StatementLine, LineType, DrilldownData, TemplateLine, Account, BudgetEntry } from '../types';
import { FISCAL_MONTH_LABELS } from '../constants';


const MOCK_DELAY = 500;

const createStatementLines = (): StatementLine[] => {
  const data: Omit<StatementLine, 'children' | 'level' | 'variance' | 'variance_percent' | 'yoy_percent'>[] = [
    // Revenue
    { id: '1', template_id: '1', parent_id: null, line_type: LineType.GROUP, display_name: "REVENUE", code: 'REV', order_index: 0, period: 433455.59, ytd: 1500000, budget: 1450000, prior_year_ytd: 1300000 },
    { id: '2', template_id: '1', parent_id: '1', line_type: LineType.LINE, display_name: "Sales / Cash (4100)", code: '4100', order_index: 1, period: 303800.93, ytd: 1000000, budget: 980000, prior_year_ytd: 900000 },
    { id: '3', template_id: '1', parent_id: '1', line_type: LineType.LINE, display_name: "Sales / Charges (4200)", code: '4200', order_index: 2, period: 129654.66, ytd: 500000, budget: 470000, prior_year_ytd: 400000 },
    { id: '4', template_id: '1', parent_id: '1', line_type: LineType.SUBTOTAL, display_name: "TOTAL REVENUE", code: 'TOTREV', order_index: 3, period: 433455.59, ytd: 1500000, budget: 1450000, prior_year_ytd: 1300000 },
    
    // Expenses
    { id: '5', template_id: '1', parent_id: null, line_type: LineType.GROUP, display_name: "EXPENSES", code: 'EXP', order_index: 4, period: 2700, ytd: 80000, budget: 85000, prior_year_ytd: 75000 },
    { id: '6', template_id: '1', parent_id: '5', line_type: LineType.LINE, display_name: "Advertising (6100)", code: 'ADV_L', order_index: 5, period: 1700, ytd: 25000, budget: 28000, prior_year_ytd: 22000 },
    { id: '7', template_id: '1', parent_id: '5', line_type: LineType.LINE, display_name: "Salaries (6200)", code: 'SAL_L', order_index: 6, period: 1000, ytd: 55000, budget: 57000, prior_year_ytd: 53000 },
    { id: '8', template_id: '1', parent_id: '5', line_type: LineType.SUBTOTAL, display_name: "TOTAL EXPENSE", code: 'TEXP', order_index: 7, period: 2700, ytd: 80000, budget: 85000, prior_year_ytd: 75000 },

    // Net Income
    { id: '9', template_id: '1', parent_id: null, line_type: LineType.FORMULA, display_name: "NET INCOME", code: 'NET', order_index: 8, period: 430755.59, ytd: 1420000, budget: 1365000, prior_year_ytd: 1225000, formula: 'TOTREV - TEXP' },
  ];

  const processed = data.map(line => {
    const variance = line.ytd - line.budget;
    const variance_percent = line.budget !== 0 ? (variance / Math.abs(line.budget)) * 100 : null;
    const yoy_percent = line.prior_year_ytd !== 0 ? ((line.ytd - line.prior_year_ytd) / Math.abs(line.prior_year_ytd)) * 100 : null;
    return { ...line, variance, variance_percent, yoy_percent } as StatementLine
  });

  const buildHierarchy = (items: StatementLine[], parentId: string | null = null, level = 0): StatementLine[] => {
    return items
      .filter(item => item.parent_id === parentId)
      .sort((a,b) => a.order_index - b.order_index)
      .flatMap(item => [
        { ...item, level },
        ...buildHierarchy(items, item.id, level + 1),
      ]);
  };
  
  return buildHierarchy(processed);
};


export const getDashboardData = (): Promise<DashboardData> => new Promise(resolve => {
    setTimeout(() => {
        resolve({
            netIncome: { actual: 1420000, budget: 1365000 },
            revenue: { actual: 1500000, budget: 1450000 },
            expenses: { actual: 80000, budget: 85000 },
            revenueTrend: [
                { month: 'Nov', actual: 350000, budget: 340000 },
                { month: 'Dec', actual: 380000, budget: 370000 },
                { month: 'Jan', actual: 360000, budget: 365000 },
                { month: 'Feb', actual: 410000, budget: 375000 },
            ],
        });
    }, MOCK_DELAY);
});

export const getStatementData = (): Promise<StatementLine[]> => new Promise(resolve => {
    setTimeout(() => {
        resolve(createStatementLines());
    }, MOCK_DELAY);
});

export const getDrilldownData = (lineId: string): Promise<DrilldownData> => new Promise(resolve => {
    setTimeout(() => {
        if (lineId === '6') { // Advertising
            resolve({
                actuals: [
                    { id: '1', date: '2025-02-10', doc_no: 'AP-9876', description: 'Radio Spot Feb', amount_signed: 500.00 },
                    { id: '2', date: '2025-02-15', doc_no: 'AP-9911', description: 'TV Campaign Feb', amount_signed: 1200.00 },
                ],
                budget: [
                    { account_number: '6100', subitem_name: 'TV', monthly_amounts: [1000,1000,1000,1200], total: 4200 },
                    { account_number: '6100', subitem_name: 'Radio', monthly_amounts: [500,500,500,500], total: 2000 },
                    { account_number: '6100', subitem_name: 'Print', monthly_amounts: [200,200,200,200], total: 800 },
                ]
            });
        } else {
            resolve({
                actuals: [
                    { id: '3', date: '2025-02-03', doc_no: 'POS-20250203', description: 'POS Day 03', amount_signed: 303800.93 },
                    { id: '4', date: '2025-02-05', doc_no: 'HA-20250205', description: 'House Account Billing', amount_signed: 129654.66 },
                ],
                budget: [
                    { account_number: '4100', subitem_name: 'N/A', monthly_amounts: [250000, 260000, 240000, 230000], total: 980000 }
                ]
            });
        }
    }, MOCK_DELAY);
});

export const getTemplate = (): Promise<TemplateLine[]> => new Promise(resolve => {
    const lines: Omit<TemplateLine, 'children'>[] = [
        { id: '1', code: 'REV', display_name: 'REVENUE', line_type: LineType.GROUP, parent_id: null },
        { id: '2', code: '4100', display_name: 'SALES / CASH', line_type: LineType.LINE, parent_id: '1', accounts: ['4100'] },
        { id: '3', code: '4200', display_name: 'SALES / CHARGES', line_type: LineType.LINE, parent_id: '1', accounts: ['4200'] },
        { id: '4', code: 'TOTREV', display_name: 'TOTAL REVENUE', line_type: LineType.SUBTOTAL, parent_id: '1' },
        { id: '5', code: 'EXP', display_name: 'EXPENSES', line_type: LineType.GROUP, parent_id: null },
        { id: '6', code: 'ADV', display_name: 'ADVERTISING', line_type: LineType.GROUP, parent_id: '5' },
        { id: '7', code: 'ADV_L', display_name: 'Advertising (6100)', line_type: LineType.LINE, parent_id: '6', accounts: ['6100'] },
        { id: '8', code: 'TOT_ADV', display_name: 'TOTAL ADVERTISING', line_type: LineType.SUBTOTAL, parent_id: '6' },
        { id: '9', code: 'SAL', display_name: 'SALARIES', line_type: LineType.GROUP, parent_id: '5' },
        { id: '10', code: 'SAL_L', display_name: 'Salaries (6200)', line_type: LineType.LINE, parent_id: '9', accounts: ['6200'] },
        { id: '11', code: 'TOT_SAL', display_name: 'TOTAL SALARIES', line_type: LineType.SUBTOTAL, parent_id: '9' },
        { id: '12', code: 'TEXP', display_name: 'TOTAL EXPENSE', line_type: LineType.SUBTOTAL, parent_id: '5' },
        { id: '13', code: 'NET', display_name: 'NET INCOME', line_type: LineType.FORMULA, parent_id: null, formula: 'TOTREV - TEXP' },
    ];
    
    const buildHierarchy = (items: TemplateLine[], parentId: string | null = null): TemplateLine[] => {
        return items
          .filter(item => item.parent_id === parentId)
          .map(item => ({
            ...item,
            children: buildHierarchy(items, item.id),
          }));
      };

    setTimeout(() => resolve(buildHierarchy(lines as TemplateLine[])), MOCK_DELAY);
});

export const getAccounts = (): Promise<Account[]> => new Promise(resolve => {
    setTimeout(() => {
        resolve([
            { account_number: '4100', account_name: 'Sales / Cash' },
            { account_number: '4200', account_name: 'Sales / Charges' },
            { account_number: '6100', account_name: 'Advertising' },
            { account_number: '6200', account_name: 'Salaries' },
            { account_number: '6300', account_name: 'Rent' },
            { account_number: '6400', account_name: 'Utilities' },
        ]);
    }, MOCK_DELAY);
});

export const getBudgetData = (): Promise<BudgetEntry[]> => new Promise(resolve => {
    setTimeout(() => {
        const months = FISCAL_MONTH_LABELS.reduce((acc, month) => ({ ...acc, [month]: 0 }), {});
        resolve([
            { id: '1', account_number: '6100', account_name: 'Advertising', subitem_name: 'TV', months: {...months, 'November': 1000, 'December': 1000, 'January': 1000, 'February': 1200 }, total: 4200 },
            { id: '2', account_number: '6100', account_name: 'Advertising', subitem_name: 'Radio', months: {...months, 'November': 500, 'December': 500, 'January': 500, 'February': 500 }, total: 2000 },
            { id: '3', account_number: '6200', account_name: 'Salaries', subitem_name: 'Staff', months: {...months, 'November': 12000, 'December': 12000, 'January': 12500, 'February': 12500 }, total: 49000 },
        ]);
    }, MOCK_DELAY);
});

export const uploadGLFile = (file: File): Promise<{ message: string, summary: object }> => new Promise((resolve, reject) => {
    setTimeout(() => {
        if (file.name.endsWith('.xlsx') || file.name.endsWith('.csv')) {
            resolve({
                message: 'File processed successfully.',
                summary: { rows_processed: 1250, new_entries: 1200, updated_entries: 50 }
            });
        } else {
            reject(new Error('Invalid file type. Please upload XLSX or CSV.'));
        }
    }, 1500);
});
