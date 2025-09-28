export interface DashboardData {
  netIncome: {
    actual: number;
    budget: number;
  };
  revenue: {
    actual: number;
    budget: number;
  };
  expenses: {
    actual: number;
    budget: number;
  };
  revenueTrend: { month: string; actual: number; budget: number }[];
}

export enum LineType {
  GROUP = 'group',
  LINE = 'line',
  SUBTOTAL = 'subtotal',
  FORMULA = 'formula',
}

export interface StatementLine {
  id: string;
  template_id: string;
  parent_id: string | null;
  line_type: LineType;
  display_name: string;
  code: string;
  order_index: number;
  formula?: string;
  children?: StatementLine[];
  level: number;
  // Data fields
  period: number;
  ytd: number;
  budget: number;
  variance: number;
  variance_percent: number | null;
  prior_year_ytd: number;
  yoy_percent: number | null;
}

export interface GLTransaction {
    id: string;
    date: string;
    doc_no: string;
    description: string;
    amount_signed: number;
}

export interface BudgetDetail {
    account_number: string;
    subitem_name: string;
    monthly_amounts: number[];
    total: number;
}

export interface DrilldownData {
    actuals: GLTransaction[];
    budget: BudgetDetail[];
}

export interface TemplateLine {
    id: string;
    code: string;
    display_name: string;
    line_type: LineType;
    parent_id: string | null;
    accounts?: string[];
    formula?: string;
    children?: TemplateLine[];
}

export interface Account {
    account_number: string;
    account_name: string;
}

export interface BudgetEntry {
    id: string;
    account_number: string;
    account_name: string;
    subitem_name: string;
    months: { [month: string]: number };
    total: number;
}
