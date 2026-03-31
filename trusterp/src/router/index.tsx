import Layout from '@/pages/Layout'
import FinancialReports from '@/pages/FinancialReports'
import Dashboard from '@/pages/Dashboard'
import Payable from '@/pages/Payable'
import Selling from '@/pages/Selling'
import Stock from '@/pages/Stock'
import { createBrowserRouter, Navigate } from 'react-router'
import { Customers } from '@/pages/Customers'
import ListView from '@/pages/ListView'

const base = import.meta.env.VITE_BASE_URL

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Layout />,
      children: [
        { index: true, element: <Navigate to="/dashboard" replace /> },
        { path: 'dashboard', element: <Dashboard /> },
        { path: 'accounting', element: <Selling /> },
        { path: 'stock', element: <Stock /> },
        { path: 'customers', element: <Customers /> },
        { path: 'purchasing', element: <Payable /> },
        { path: 'reports', element: <FinancialReports /> },
        { path: ':parent/', element: <ListView /> },
        { path: ':parent/:child', element: <ListView /> },
      ],
    },
    // {
    //   path: '*',
    //   element: <Navigate to="/dashboard" replace />,
    // },
  ],
  { basename: base }
)
