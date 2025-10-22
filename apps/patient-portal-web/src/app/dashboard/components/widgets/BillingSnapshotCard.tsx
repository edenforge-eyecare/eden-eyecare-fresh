'use client';

import { CreditCard, DollarSign, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { invoicesStorage } from '../../../../../lib/localStorage';

export default function BillingSnapshotCard() {
  const [outstandingBalance, setOutstandingBalance] = useState(0);
  const [lastInvoiceDate, setLastInvoiceDate] = useState<string | null>(null);
  const [lastInvoiceAmount, setLastInvoiceAmount] = useState(0);

  useEffect(() => {
    const balance = invoicesStorage.getOutstandingBalance();
    setOutstandingBalance(balance);

    const invoices = invoicesStorage.getAll();
    if (invoices.length > 0) {
      const sortedInvoices = [...invoices].sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      const latest = sortedInvoices[0];
      setLastInvoiceDate(latest.date);
      setLastInvoiceAmount(latest.totalAmount);
    }
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
          <CreditCard className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Billing</h3>
          <p className="text-sm text-gray-500">Account balance</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-600 mb-1">Outstanding Balance</p>
          <p className="text-3xl font-bold text-gray-900">
            {formatCurrency(outstandingBalance)}
          </p>
        </div>

        {lastInvoiceDate && (
          <div className="pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Last Invoice</span>
              <span className="font-medium text-gray-900">
                {formatCurrency(lastInvoiceAmount)}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {formatDate(lastInvoiceDate)}
            </p>
          </div>
        )}

        {outstandingBalance > 0 && (
          <button className="w-full h-11 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition font-medium text-base flex items-center justify-center gap-2 shadow-md">
            <DollarSign className="w-4 h-4" />
            Pay Now
          </button>
        )}

        <button className="w-full h-11 flex items-center justify-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium text-base rounded-lg hover:bg-emerald-50 transition">
          View All Invoices
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
