// TallyHub v3.0 - Dashboard Home Page
// Server-side rendered dashboard overview

import { 
  CurrencyDollarIcon, 
  ShoppingBagIcon, 
  CubeIcon,
  UsersIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';
import { DashboardLayout } from '@/components/layout';
import { Card, CardBody, CardTitle } from '@/components/ui';
import { formatCurrency, formatNumber } from '@/lib/utils';

// Sample data (would come from API in production)
const stats = [
  {
    name: 'Total Revenue',
    value: 45231.89,
    change: 12.5,
    changeType: 'positive' as const,
    icon: CurrencyDollarIcon,
    format: 'currency',
  },
  {
    name: 'Total Orders',
    value: 1234,
    change: 8.2,
    changeType: 'positive' as const,
    icon: ShoppingBagIcon,
    format: 'number',
  },
  {
    name: 'Products in Stock',
    value: 5678,
    change: -2.1,
    changeType: 'negative' as const,
    icon: CubeIcon,
    format: 'number',
  },
  {
    name: 'Active Customers',
    value: 892,
    change: 5.7,
    changeType: 'positive' as const,
    icon: UsersIcon,
    format: 'number',
  },
];

const lowStockItems = [
  { id: 1, name: 'iPhone 15 Pro Max', sku: 'APL-IP15PM-256', stock: 3, reorderPoint: 10 },
  { id: 2, name: 'Samsung Galaxy S24', sku: 'SAM-GS24-128', stock: 5, reorderPoint: 15 },
  { id: 3, name: 'MacBook Air M3', sku: 'APL-MBA-M3-256', stock: 2, reorderPoint: 5 },
  { id: 4, name: 'Sony WH-1000XM5', sku: 'SNY-WH1KXM5-BK', stock: 4, reorderPoint: 8 },
];

const recentTransactions = [
  { id: 'TXN001', customer: 'John Smith', amount: 299.99, status: 'completed', time: '2 mins ago' },
  { id: 'TXN002', customer: 'Sarah Johnson', amount: 149.50, status: 'completed', time: '15 mins ago' },
  { id: 'TXN003', customer: 'Mike Wilson', amount: 599.00, status: 'pending', time: '1 hour ago' },
  { id: 'TXN004', customer: 'Emily Davis', amount: 89.99, status: 'completed', time: '2 hours ago' },
  { id: 'TXN005', customer: 'Chris Brown', amount: 450.00, status: 'refunded', time: '3 hours ago' },
];

export default function DashboardPage() {
  return (
    <DashboardLayout currentPath="/dashboard">
      <div className="space-y-6">
        {/* Page header */}
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-base-content/60 mt-1">
            Welcome back! Here&apos;s what&apos;s happening with your business today.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.name} className="shadow-sm">
              <CardBody className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-base-content/60 font-medium">{stat.name}</p>
                    <p className="text-2xl font-bold mt-1">
                      {stat.format === 'currency' 
                        ? formatCurrency(stat.value) 
                        : formatNumber(stat.value)}
                    </p>
                    <div className={`flex items-center gap-1 mt-2 text-sm ${
                      stat.changeType === 'positive' ? 'text-success' : 'text-error'
                    }`}>
                      {stat.changeType === 'positive' ? (
                        <ArrowTrendingUpIcon className="w-4 h-4" />
                      ) : (
                        <ArrowTrendingDownIcon className="w-4 h-4" />
                      )}
                      <span>{stat.changeType === 'positive' ? '+' : ''}{stat.change}%</span>
                      <span className="text-base-content/50">vs last month</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Transactions */}
          <Card className="lg:col-span-2 shadow-sm">
            <CardBody>
              <CardTitle className="text-lg mb-4">Recent Transactions</CardTitle>
              <div className="overflow-x-auto">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th>Transaction ID</th>
                      <th>Customer</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentTransactions.map((txn) => (
                      <tr key={txn.id} className="hover">
                        <td className="font-mono text-sm">{txn.id}</td>
                        <td>{txn.customer}</td>
                        <td className="font-medium">{formatCurrency(txn.amount)}</td>
                        <td>
                          <span className={`badge badge-sm ${
                            txn.status === 'completed' ? 'badge-success' :
                            txn.status === 'pending' ? 'badge-warning' :
                            'badge-error'
                          }`}>
                            {txn.status}
                          </span>
                        </td>
                        <td className="text-base-content/60 text-sm">{txn.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4">
                <a href="/dashboard/transactions" className="btn btn-ghost btn-sm">
                  View all transactions →
                </a>
              </div>
            </CardBody>
          </Card>

          {/* Low Stock Alerts */}
          <Card className="shadow-sm">
            <CardBody>
              <CardTitle className="text-lg mb-4 flex items-center gap-2">
                <ExclamationTriangleIcon className="w-5 h-5 text-warning" />
                Low Stock Alerts
              </CardTitle>
              <div className="space-y-3">
                {lowStockItems.map((item) => (
                  <div 
                    key={item.id}
                    className="flex items-center gap-3 p-3 bg-warning/5 border border-warning/20 rounded-lg"
                  >
                    <div className="w-10 h-10 bg-base-200 rounded-lg flex items-center justify-center">
                      <CubeIcon className="w-5 h-5 text-base-content/50" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{item.name}</p>
                      <p className="text-xs text-base-content/50">{item.sku}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-warning">{item.stock}</p>
                      <p className="text-xs text-base-content/50">of {item.reorderPoint}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <a href="/dashboard/inventory?filter=low-stock" className="btn btn-warning btn-sm btn-block">
                  View all low stock items
                </a>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="shadow-sm">
          <CardBody>
            <CardTitle className="text-lg mb-4">Quick Actions</CardTitle>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <a href="/dashboard/pos" className="btn btn-primary gap-2">
                <ShoppingBagIcon className="w-5 h-5" />
                New Sale
              </a>
              <a href="/dashboard/inventory/add" className="btn btn-outline gap-2">
                <CubeIcon className="w-5 h-5" />
                Add Product
              </a>
              <a href="/dashboard/customers/add" className="btn btn-outline gap-2">
                <UsersIcon className="w-5 h-5" />
                Add Customer
              </a>
              <a href="/dashboard/reports" className="btn btn-outline gap-2">
                <ArrowTrendingUpIcon className="w-5 h-5" />
                View Reports
              </a>
            </div>
          </CardBody>
        </Card>
      </div>
    </DashboardLayout>
  );
}
