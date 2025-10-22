'use client';

import { useState, useEffect } from 'react';
import { Pill, Search, ShoppingCart, AlertCircle, Package } from 'lucide-react';
import { medicationsCatalog } from '../../../../lib/catalogs/medicationsCatalog';

type CategoryType = 'all' | 'eye-drops' | 'antibiotics' | 'pain-relief' | 'vitamins';

const stockStatusColors = {
  'in-stock': 'bg-emerald-100 text-emerald-700 border-emerald-300',
  'low-stock': 'bg-yellow-100 text-yellow-700 border-yellow-300',
  'out-of-stock': 'bg-red-100 text-red-700 border-red-300',
};

const stockStatusLabels = {
  'in-stock': 'In Stock',
  'low-stock': 'Low Stock',
  'out-of-stock': 'Out of Stock',
};

export default function PharmacyPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMedication, setSelectedMedication] = useState<typeof medicationsCatalog[0] | null>(null);

  const filterMedications = () => {
    let filtered = [...medicationsCatalog];

    if (activeCategory !== 'all') {
      const categoryMap: Record<CategoryType, string> = {
        'all': '',
        'eye-drops': 'Eye Care',
        'antibiotics': 'Antibiotic',
        'pain-relief': 'Pain Relief',
        'vitamins': 'Supplement',
      };
      filtered = filtered.filter(med => med.category === categoryMap[activeCategory]);
    }

    if (searchQuery) {
      filtered = filtered.filter(med =>
        med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        med.genericName?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredMedications = filterMedications();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-6 ">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Pharmacy</h1>
            <p className="text-gray-600">Browse and order your medications online</p>
          </div>
          <button className="h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center">
            <Package className="w-4 h-4 mr-2" />
            View Orders
          </button>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6 p-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search medications by name or generic name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 w-full pl-12 pr-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeCategory === 'all'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Medications
              </button>
              <button
                onClick={() => setActiveCategory('eye-drops')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeCategory === 'eye-drops'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Eye Drops
              </button>
              <button
                onClick={() => setActiveCategory('antibiotics')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeCategory === 'antibiotics'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Antibiotics
              </button>
              <button
                onClick={() => setActiveCategory('pain-relief')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeCategory === 'pain-relief'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Pain Relief
              </button>
              <button
                onClick={() => setActiveCategory('vitamins')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeCategory === 'vitamins'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Vitamins & Supplements
              </button>
            </div>
          </div>
        </div>

        {/* Medications Grid */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="p-6">
            {filteredMedications.length === 0 ? (
              <div className="text-center py-12">
                <Pill className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No medications found</h3>
                <p className="text-gray-600">Try adjusting your search or filter</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMedications.map((medication) => (
                  <div
                    key={medication.id}
                    onClick={() => setSelectedMedication(medication)}
                    className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow duration-200 cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                        <Pill className="w-8 h-8 text-white" />
                      </div>
                      {medication.prescriptionRequired && (
                        <span className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded font-semibold flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          Rx
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{medication.name}</h3>
                    {medication.genericName && (
                      <p className="text-sm text-gray-600 mb-2">Generic: {medication.genericName}</p>
                    )}
                    
                    <p className="text-sm text-gray-700 mb-3">{medication.strength} - {medication.form}</p>

                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-emerald-600">{formatPrice(medication.price)}</span>
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold border ${
                          stockStatusColors[medication.stockStatus]
                        }`}
                      >
                        {stockStatusLabels[medication.stockStatus]}
                      </span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      disabled={medication.stockStatus === 'out-of-stock'}
                      className="w-full h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Medication Detail Modal */}
        {selectedMedication && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">{selectedMedication.name}</h2>
                  <button
                    onClick={() => setSelectedMedication(null)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                    <Pill className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-emerald-600 mb-1">{formatPrice(selectedMedication.price)}</p>
                    <span
                      className={`px-3 py-1 rounded-lg text-sm font-semibold border ${
                        stockStatusColors[selectedMedication.stockStatus]
                      }`}
                    >
                      {stockStatusLabels[selectedMedication.stockStatus]}
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  {selectedMedication.genericName && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Generic Name:</span>
                      <span className="font-semibold text-gray-900">{selectedMedication.genericName}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Strength:</span>
                    <span className="font-semibold text-gray-900">{selectedMedication.strength}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Form:</span>
                    <span className="font-semibold text-gray-900">{selectedMedication.form}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Category:</span>
                    <span className="font-semibold text-gray-900">{selectedMedication.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Prescription Required:</span>
                    <span className="font-semibold text-gray-900">{selectedMedication.prescriptionRequired ? 'Yes' : 'No'}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Description</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-900">
                      Detailed medication information, usage instructions, side effects, and warnings would be displayed here in a production environment.
                    </p>
                  </div>
                </div>

                {selectedMedication.prescriptionRequired && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-red-900 mb-1">Prescription Required</h4>
                      <p className="text-sm text-red-800">This medication requires a valid prescription from your doctor. You'll need to upload your prescription during checkout.</p>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    disabled={selectedMedication.stockStatus === 'out-of-stock'}
                    className="flex-1 h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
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
