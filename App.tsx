import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import IncomeStatement from './pages/IncomeStatement';
import BudgetEditor from './pages/BudgetEditor';
import TemplateEditor from './pages/TemplateEditor';
import GLImport from './pages/GLImport';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/statement" element={<IncomeStatement />} />
          <Route path="/budgets" element={<BudgetEditor />} />
          <Route path="/template" element={<TemplateEditor />} />
          <Route path="/import" element={<GLImport />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
