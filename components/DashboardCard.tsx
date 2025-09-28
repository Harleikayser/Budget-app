import React from 'react';
import { Card } from './ui/Card';

interface DashboardCardProps {
  title: string;
  actual: number;
  budget: number;
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
};

const DashboardCard: React.FC<DashboardCardProps> = ({ title, actual, budget }) => {
  const variance = actual - budget;
  const variancePercent = budget !== 0 ? (variance / Math.abs(budget)) * 100 : 0;
  const isPositive = variance >= 0;

  return (
    <Card className="p-6">
      <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
      <p className="mt-1 text-3xl font-semibold text-gray-900">{formatCurrency(actual)}</p>
      <div className="mt-4 flex items-baseline text-sm">
        <div className={`flex items-center ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? (
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd"></path></svg>
          ) : (
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-3.707-9.293l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 10.586V7a1 1 0 11-2 0v3.586L7.707 9.293a1 1 0 01-1.414-1.414z" clipRule="evenodd"></path></svg>
          )}
          <span>{formatCurrency(variance)} ({variancePercent.toFixed(1)}%)</span>
        </div>
        <span className="ml-2 text-xs text-muted-foreground">vs Budget</span>
      </div>
    </Card>
  );
};

export default DashboardCard;
