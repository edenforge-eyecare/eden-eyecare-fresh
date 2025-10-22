'use client';

import { useState, useEffect } from 'react';
import { DollarSign, Calendar, FileText, Download, CreditCard } from 'lucide-react';
import { invoicesStorage } from '../../../../lib/localStorage';
import type { Invoice } from '../../../../lib/mockData';

type TabType = 'outstanding' | 'paid' | 'all';

const statusColors = {
  outstanding: 'bg-red-100 text-red-700 border-red-300',
  paid: 'bg-emerald-100 text-emerald-700 border-emerald-300',
  processing: 'bg-yellow-100 text-yellow-700 border-yellow-300',
};

export default function BillingPage() {
  const [activeTab, setActiveTab] = useState<TabType>('outstanding');
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  useEffect(() => {
    const allInvoices = invoicesStorage.getAll();
    setInvoices(allInvoices);
  }, []);

  const filterInvoices = (tab: TabType) => {
    switch (tab) {
      case 'outstanding':
        return invoices.filter(inv => inv.status === 'outstanding');
      case 'paid':
        return invoices.filter(inv => inv.status === 'paid');
      default:
        return invoices;
    }
  };

  const filteredInvoices = filterInvoices(activeTab);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const totalOutstanding = invoices
    .filter(inv => inv.status === 'outstanding')
    .reduce((sum, inv) => sum + inv.totalAmount, 0);

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-6 ">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Billing</h1>
          <p className="text-gray-600">View and manage your medical bills and payments</p>
        </div>

        {/* Outstanding Balance Card */}
        {totalOutstanding > 0 && (
          <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-6 mb-6 text-white">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-red-100 mb-1">Total Outstanding Balance</p>
                <h2 className="text-4xl font-bold">{formatCurrency(totalOutstanding)}</h2>
              </div>
              <button className="h-11 px-6 text-base bg-white text-red-600 font-semibold rounded-lg hover:bg-red-50 transition-all duration-200 inline-flex items-center justify-center">
                <CreditCard className="w-5 h-5 mr-2" />
                Pay Now
              </button>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <div className="flex space-x-8 px-6" role="tablist">
              <button
                onClick={() => setActiveTab('outstanding')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 ${
                  activeTab === 'outstanding'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Outstanding
                {filterInvoices('outstanding').length > 0 && (
                  <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-red-500 text-white">
                    {filterInvoices('outstanding').length}
                  </span>
                )}
              </button>
              
              <button
                onClick={() => setActiveTab('paid')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 ${
                  activeTab === 'paid'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Paid
              </button>
              
              <button
                onClick={() => setActiveTab('all')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 ${
                  activeTab === 'all'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                All
              </button>
            </div>
          </div>

          {/* Invoice Cards */}
          <div className="p-6">
            {filteredInvoices.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No {activeTab} invoices
                </h3>
                <p className="text-gray-600">
                  {activeTab === 'outstanding' 
                    ? "You don't have any outstanding bills."
                    : activeTab === 'paid'
                    ? "You don't have any paid invoices."
                    : "You don't have any invoices."}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredInvoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow duration-200 cursor-pointer"
                    onClick={() => setSelectedInvoice(invoice)}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      {/* Left Section */}
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                            invoice.status === 'outstanding'
                              ? 'bg-red-100'
                              : invoice.status === 'paid'
                              ? 'bg-emerald-100'
                              : 'bg-yellow-100'
                          }`}>
                            <DollarSign className={`w-6 h-6 ${
                              invoice.status === 'outstanding'
                                ? 'text-red-600'
                                : invoice.status === 'paid'
                                ? 'text-emerald-600'
                                : 'text-yellow-600'
                            }`} />
                          </div>
                          
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                              Invoice #{invoice.invoiceNumber}
                            </h3>
                            <p className="text-gray-600 mb-3">{invoice.serviceDescription}</p>
                            
                            <div className="flex flex-wrap gap-4 text-sm">
                              <div className="flex items-center text-gray-700">
                                <Calendar className="w-4 h-4 mr-2 text-emerald-600" />
                                {formatDate(invoice.date)}
                              </div>
                              {invoice.dueDate && (
                                <div className="flex items-center text-gray-700">
                                  <Calendar className="w-4 h-4 mr-2 text-red-600" />
                                  Due: {formatDate(invoice.dueDate)}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Section */}
                      <div className="flex flex-col items-start lg:items-end gap-3">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Amount Due</p>
                          <p className="text-2xl font-bold text-gray-900">
                            {formatCurrency(invoice.totalAmount)}
                          </p>
                        </div>
                        
                        <span
                          className={`px-3 py-1 rounded-lg text-sm font-semibold border ${
                            statusColors[invoice.status as keyof typeof statusColors]
                          }`}
                        >
                          {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                        </span>

                        <div className="flex gap-2">
                          {invoice.status === 'outstanding' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                              }}
                              className="h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center"
                            >
                              <CreditCard className="w-4 h-4 mr-2" />
                              Pay Now
                            </button>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className="h-11 px-4 text-base border-2 border-emerald-500 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-all duration-200 inline-flex items-center justify-center"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Receipt
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Invoice Detail Modal */}
        {selectedInvoice && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Invoice Details</h2>
                  <button
                    onClick={() => setSelectedInvoice(null)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-600">Invoice Number</p>
                    <p className="text-lg font-semibold text-gray-900">{selectedInvoice.invoiceNumber}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-lg text-sm font-semibold border ${
                      statusColors[selectedInvoice.status as keyof typeof statusColors]
                    }`}
                  >
                    {selectedInvoice.status.charAt(0).toUpperCase() + selectedInvoice.status.slice(1)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Invoice Date</p>
                    <p className="font-semibold text-gray-900">{formatDate(selectedInvoice.date)}</p>
                  </div>
                  {selectedInvoice.dueDate && (
                    <div>
                      <p className="text-sm text-gray-600">Due Date</p>
                      <p className="font-semibold text-gray-900">{formatDate(selectedInvoice.dueDate)}</p>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Services</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-900">{selectedInvoice.serviceDescription}</span>
                      <span className="font-semibold text-gray-900">{formatCurrency(selectedInvoice.totalAmount)}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-gray-900">Total Amount</span>
                    <span className="text-gray-900">{formatCurrency(selectedInvoice.totalAmount)}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  {selectedInvoice.status === 'outstanding' && (
                    <button className="flex-1 h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Pay Now
                    </button>
                  )}
                  <button className="flex-1 h-11 px-4 text-base border-2 border-emerald-500 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-all duration-200 inline-flex items-center justify-center">
                    <Download className="w-4 h-4 mr-2" />
                    Download Receipt
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
