import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import PageTitle from '../components/PageTitle';
import DashboardCard from '../components/DashboardCard';
import { useApi } from '../hooks/useApi';
import { getDashboardData } from '../services/api';
import { Spinner } from '../components/ui/Spinner';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

const formatCurrencyAxis = (value: number) => {
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
    return value.toString();
};

const Dashboard: React.FC = () => {
  const { data, status } = useApi(getDashboardData);

  if (status === 'loading' || !data) {
    return <div className="flex justify-center items-center h-64"><Spinner className="w-8 h-8" /></div>;
  }
  
  if (status === 'error') {
    return <div className="text-red-500">Failed to load dashboard data.</div>;
  }

  return (
    <>
      <PageTitle title="Dashboard" subtitle="Fiscal Year 2025 Summary" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <DashboardCard title="Net Income" actual={data.netIncome.actual} budget={data.netIncome.budget} />
        <DashboardCard title="Total Revenue" actual={data.revenue.actual} budget={data.revenue.budget} />
        <DashboardCard title="Total Expenses" actual={data.expenses.actual} budget={data.expenses.budget} />
      </div>

      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>YTD Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={data.revenueTrend}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={formatCurrencyAxis} />
                    <Tooltip formatter={(value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)} />
                    <Legend />
                    <Line type="monotone" dataKey="actual" stroke="#1d4ed8" strokeWidth={2} name="Actual" />
                    <Line type="monotone" dataKey="budget" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" name="Budget" />
                </LineChart>
                </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default Dashboard;
