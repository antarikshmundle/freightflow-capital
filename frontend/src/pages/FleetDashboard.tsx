import { useState, useEffect } from 'react';
import UploadInvoiceButton from '../components/dashboard/UploadInvoiceButton';
import StatusTracker from '../components/dashboard/StatusTracker';
import ActiveFundedCard from '../components/dashboard/ActiveFundedCard';
import TransactionHistoryTable from '../components/dashboard/TransactionHistoryTable';
import { Truck, Bell, Settings, User } from 'lucide-react';

export default function FleetDashboard() {
  return (
    <div className="min-h-screen bg-secondary/30 pt-16">
      {/* Dashboard header */}
      <div className="brand-gradient text-white py-8">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-display font-bold text-xl text-white">Fleet Owner Dashboard</h1>
                <p className="text-blue-200/70 text-sm">Welcome back, Rajesh Kumar · Demo Account</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <Bell className="w-4 h-4 text-white" />
              </button>
              <button className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <Settings className="w-4 h-4 text-white" />
              </button>
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard content */}
      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Top row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <UploadInvoiceButton />
          </div>
          <div>
            <ActiveFundedCard />
          </div>
        </div>

        {/* Status tracker */}
        <div className="mb-8">
          <StatusTracker />
        </div>

        {/* Transaction history */}
        <TransactionHistoryTable />
      </div>
    </div>
  );
}
