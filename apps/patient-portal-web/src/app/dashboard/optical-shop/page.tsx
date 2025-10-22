'use client';

import { useState, useEffect } from 'react';
import { Glasses, Search, ShoppingCart, Eye } from 'lucide-react';
import { eyewearFramesCatalog, contactLensesCatalog } from '../../../../lib/catalogs/eyewearCatalog';

type TabType = 'eyeglasses' | 'sunglasses' | 'contact-lenses';

export default function OpticalShopPage() {
  const [activeTab, setActiveTab] = useState<TabType>('eyeglasses');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFrame, setSelectedFrame] = useState<typeof eyewearFramesCatalog[0] | null>(null);
  const [selectedLens, setSelectedLens] = useState<typeof contactLensesCatalog[0] | null>(null);

  const filterProducts = () => {
    if (activeTab === 'contact-lenses') {
      let filtered = [...contactLensesCatalog];
      if (searchQuery) {
        filtered = filtered.filter(lens =>
          lens.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lens.type.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      return filtered;
    } else {
      let filtered = [...eyewearFramesCatalog];
      
      if (activeTab === 'sunglasses') {
        filtered = filtered.filter(frame => frame.type === 'sunglasses');
      } else {
        filtered = filtered.filter(frame => frame.type === 'eyeglasses');
      }

      if (searchQuery) {
        filtered = filtered.filter(frame =>
          frame.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          frame.model.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      return filtered;
    }
  };

  const filteredProducts = filterProducts();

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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Optical Shop</h1>
            <p className="text-gray-600">Shop for eyeglasses, sunglasses, and contact lenses</p>
          </div>
          <button className="h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center">
            <ShoppingCart className="w-4 h-4 mr-2" />
            View Cart
          </button>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6 p-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by brand, model, or type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 w-full pl-12 pr-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <div className="flex space-x-8 px-6" role="tablist">
              <button
                onClick={() => setActiveTab('eyeglasses')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 ${
                  activeTab === 'eyeglasses'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Eyeglasses
              </button>
              
              <button
                onClick={() => setActiveTab('sunglasses')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 ${
                  activeTab === 'sunglasses'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Sunglasses
              </button>
              
              <button
                onClick={() => setActiveTab('contact-lenses')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 ${
                  activeTab === 'contact-lenses'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Contact Lenses
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="p-6">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <Glasses className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600">Try adjusting your search</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeTab === 'contact-lenses' ? (
                  contactLensesCatalog.map((lens) => (
                    <div
                      key={lens.id}
                      onClick={() => setSelectedLens(lens)}
                      className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow duration-200 cursor-pointer"
                    >
                      <div className="w-full h-48 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-lg flex items-center justify-center mb-4">
                        <Eye className="w-20 h-20 text-emerald-600" />
                      </div>

                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{lens.brand}</h3>
                      <p className="text-sm text-gray-600 mb-3">{lens.type}</p>

                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-2xl font-bold text-emerald-600">{formatPrice(lens.price)}</span>
                        <span className="text-sm text-gray-600">/ box</span>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        className="w-full h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center"
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </button>
                    </div>
                  ))
                ) : (
                  filteredProducts.map((frame: typeof eyewearFramesCatalog[0]) => (
                    <div
                      key={frame.id}
                      onClick={() => setSelectedFrame(frame)}
                      className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow duration-200 cursor-pointer"
                    >
                      <div className="w-full h-48 bg-gradient-to-br from-gray-50 to-emerald-50 rounded-lg flex items-center justify-center mb-4">
                        <Glasses className="w-20 h-20 text-emerald-600" />
                      </div>

                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{frame.brand} {frame.model}</h3>
                      <p className="text-sm text-gray-600 mb-3">{frame.shape} • {frame.material} • {frame.gender}</p>

                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl font-bold text-emerald-600">{formatPrice(frame.price)}</span>
                        <div className="flex gap-1">
                          {frame.colors.slice(0, 3).map((color, idx) => (
                            <div
                              key={idx}
                              className="w-6 h-6 rounded-full border-2 border-gray-300"
                              style={{ backgroundColor: color.hex }}
                              title={color.name}
                            />
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        className="w-full h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center"
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Frame Detail Modal */}
        {selectedFrame && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">{selectedFrame.brand} {selectedFrame.model}</h2>
                  <button
                    onClick={() => setSelectedFrame(null)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="w-full h-64 bg-gradient-to-br from-gray-50 to-emerald-50 rounded-xl flex items-center justify-center">
                  <Glasses className="w-32 h-32 text-emerald-600" />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-emerald-600 mb-2">{formatPrice(selectedFrame.price)}</p>
                    <p className="text-sm text-gray-600">Frame only • Lenses sold separately</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shape:</span>
                    <span className="font-semibold text-gray-900">{selectedFrame.shape}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Material:</span>
                    <span className="font-semibold text-gray-900">{selectedFrame.material}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Gender:</span>
                    <span className="font-semibold text-gray-900">{selectedFrame.gender}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sizes Available:</span>
                    <span className="font-semibold text-gray-900">{selectedFrame.sizes.map(s => `${s.width}-${s.bridge}-${s.temple}`).join(', ')}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Available Colors</h3>
                  <div className="flex gap-3">
                    {selectedFrame.colors.map((color, idx) => (
                      <div key={idx} className="text-center">
                        <div
                          className="w-12 h-12 rounded-full border-2 border-gray-300 cursor-pointer hover:border-emerald-500 transition-colors"
                          style={{ backgroundColor: color.hex }}
                        />
                        <p className="text-xs text-gray-600 mt-1">{color.name}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 h-11 px-4 text-base border-2 border-emerald-500 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-all duration-200 inline-flex items-center justify-center">
                    <Eye className="w-4 h-4 mr-2" />
                    Virtual Try-On
                  </button>
                  <button className="flex-1 h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Lens Detail Modal */}
        {selectedLens && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">{selectedLens.brand}</h2>
                  <button
                    onClick={() => setSelectedLens(null)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="w-full h-48 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-xl flex items-center justify-center">
                  <Eye className="w-24 h-24 text-emerald-600" />
                </div>

                <div>
                  <p className="text-3xl font-bold text-emerald-600 mb-1">{formatPrice(selectedLens.price)}</p>
                  <p className="text-sm text-gray-600">Per box ({selectedLens.boxQuantity} lenses)</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Model:</span>
                    <span className="font-semibold text-gray-900">{selectedLens.model}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Wear Schedule:</span>
                    <span className="font-semibold text-gray-900">{selectedLens.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lens Type:</span>
                    <span className="font-semibold text-gray-900">{selectedLens.lensType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Correction:</span>
                    <span className="font-semibold text-gray-900">{selectedLens.correction}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Box Quantity:</span>
                    <span className="font-semibold text-gray-900">{selectedLens.boxQuantity} lenses</span>
                  </div>
                  {selectedLens.features.length > 0 && (
                    <div>
                      <p className="text-gray-600 mb-1">Features:</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedLens.features.map((feature: string, idx: number) => (
                          <span key={idx} className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-semibold">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <button className="w-full h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
