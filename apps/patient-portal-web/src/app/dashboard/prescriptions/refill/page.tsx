"use client";

import { useState } from "react";
import {
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Clock,
  MapPin,
  AlertCircle,
  Pill,
  Calendar,
  FileText,
  Send,
  Info,
  Check,
} from "lucide-react";

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  prescribedBy: string;
  lastFilled: string;
  refillsRemaining: number;
  nextRefillDate: string;
  eligibleForRefill: boolean;
  ineligibleReason?: string;
}

interface Pharmacy {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  distance: string;
  preferred: boolean;
}

export default function PrescriptionRefillPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);
  const [verifiedDosage, setVerifiedDosage] = useState(false);
  const [selectedPharmacy, setSelectedPharmacy] = useState<Pharmacy | null>(null);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [requestSubmitted, setRequestSubmitted] = useState(false);

  const mockMedications: Medication[] = [
    {
      id: "1",
      name: "Latanoprost (Xalatan) Eye Drops",
      dosage: "0.005% solution, 2.5mL",
      frequency: "One drop in both eyes at bedtime",
      prescribedBy: "Dr. Sarah Mitchell",
      lastFilled: "2025-09-15",
      refillsRemaining: 3,
      nextRefillDate: "2025-10-20",
      eligibleForRefill: true,
    },
    {
      id: "2",
      name: "Dorzolamide-Timolol (Cosopt)",
      dosage: "2%-0.5% eye drops, 10mL",
      frequency: "One drop in right eye twice daily",
      prescribedBy: "Dr. Sarah Mitchell",
      lastFilled: "2025-08-25",
      refillsRemaining: 2,
      nextRefillDate: "2025-11-01",
      eligibleForRefill: true,
    },
    {
      id: "3",
      name: "Prednisolone Acetate (Pred Forte)",
      dosage: "1% ophthalmic suspension",
      frequency: "One drop four times daily",
      prescribedBy: "Dr. James Wilson",
      lastFilled: "2025-10-10",
      refillsRemaining: 0,
      nextRefillDate: "N/A",
      eligibleForRefill: false,
      ineligibleReason: "No refills remaining - Contact your doctor",
    },
  ];

  const mockPharmacies: Pharmacy[] = [
    {
      id: "1",
      name: "CVS Pharmacy #5432",
      address: "123 Main St, San Francisco, CA 94102",
      phone: "(415) 555-1234",
      hours: "Mon-Fri: 8AM-9PM, Sat-Sun: 9AM-6PM",
      distance: "0.5 miles",
      preferred: true,
    },
    {
      id: "2",
      name: "Walgreens #9876",
      address: "456 Market St, San Francisco, CA 94103",
      phone: "(415) 555-5678",
      hours: "Mon-Sun: 24 hours",
      distance: "0.8 miles",
      preferred: false,
    },
    {
      id: "3",
      name: "Costco Pharmacy",
      address: "789 Harrison St, San Francisco, CA 94107",
      phone: "(415) 555-9012",
      hours: "Mon-Fri: 10AM-7PM, Sat: 9AM-6PM, Sun: Closed",
      distance: "1.2 miles",
      preferred: false,
    },
  ];

  const steps = [
    { number: 1, name: "Select Medication" },
    { number: 2, name: "Verify Dosage" },
    { number: 3, name: "Choose Pharmacy" },
    { number: 4, name: "Special Instructions" },
    { number: 5, name: "Review & Submit" },
    { number: 6, name: "Confirmation" },
  ];

  const handleNext = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    setRequestSubmitted(true);
    handleNext();
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return selectedMedication !== null && selectedMedication.eligibleForRefill;
      case 2:
        return verifiedDosage;
      case 3:
        return selectedPharmacy !== null;
      case 4:
        return true;
      case 5:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Prescription Refill</h1>
          <p className="text-gray-600">
            Request a refill for your eye care medications in 6 easy steps
          </p>
        </div>

        {/* Progress Steps */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${
                      currentStep > step.number
                        ? "bg-emerald-600 text-white"
                        : currentStep === step.number
                        ? "bg-emerald-600 text-white ring-4 ring-emerald-100"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {currentStep > step.number ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      step.number
                    )}
                  </div>
                  <span
                    className={`text-xs mt-2 text-center hidden sm:block ${
                      currentStep >= step.number ? "text-gray-900 font-medium" : "text-gray-500"
                    }`}
                  >
                    {step.name}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 mx-2 transition-all ${
                      currentStep > step.number ? "bg-emerald-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 min-h-[500px]">
          {/* Step 1: Select Medication */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Pill className="w-6 h-6 text-emerald-600" />
                Select Medication to Refill
              </h2>
              <p className="text-gray-600 mb-6">
                Choose which medication you would like to refill
              </p>

              <div className="space-y-4">
                {mockMedications.map((med) => (
                  <div
                    key={med.id}
                    onClick={() => med.eligibleForRefill && setSelectedMedication(med)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedMedication?.id === med.id
                        ? "border-emerald-500 bg-emerald-50"
                        : med.eligibleForRefill
                        ? "border-gray-200 hover:border-emerald-300 cursor-pointer"
                        : "border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{med.name}</h3>
                        <p className="text-sm text-gray-600">{med.dosage}</p>
                        <p className="text-sm text-gray-600 mt-1">{med.frequency}</p>
                      </div>
                      {med.eligibleForRefill ? (
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                          Eligible
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                          Not Eligible
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Prescribed by:</span>
                        <p className="font-medium text-gray-900">{med.prescribedBy}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Last filled:</span>
                        <p className="font-medium text-gray-900">
                          {new Date(med.lastFilled).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500">Refills remaining:</span>
                        <p className="font-medium text-gray-900">{med.refillsRemaining}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Next refill date:</span>
                        <p className="font-medium text-gray-900">{med.nextRefillDate}</p>
                      </div>
                    </div>

                    {!med.eligibleForRefill && med.ineligibleReason && (
                      <div className="mt-3 p-3 bg-amber-50 rounded border border-amber-200">
                        <p className="text-sm text-amber-700 flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          {med.ineligibleReason}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Verify Dosage */}
          {currentStep === 2 && selectedMedication && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
                Verify Medication Details
              </h2>
              <p className="text-gray-600 mb-6">
                Please confirm the medication details are correct
              </p>

              <div className="bg-blue-50 rounded-lg border border-blue-200 p-6 mb-6">
                <h3 className="font-semibold text-blue-900 mb-4">{selectedMedication.name}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-blue-700">Dosage:</span>
                    <p className="font-medium text-blue-900 mt-1">{selectedMedication.dosage}</p>
                  </div>
                  <div>
                    <span className="text-blue-700">Frequency:</span>
                    <p className="font-medium text-blue-900 mt-1">{selectedMedication.frequency}</p>
                  </div>
                  <div>
                    <span className="text-blue-700">Prescribed by:</span>
                    <p className="font-medium text-blue-900 mt-1">{selectedMedication.prescribedBy}</p>
                  </div>
                  <div>
                    <span className="text-blue-700">Refills remaining:</span>
                    <p className="font-medium text-blue-900 mt-1">{selectedMedication.refillsRemaining}</p>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg border border-amber-200 p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-amber-900 mb-1">Important</h4>
                    <p className="text-sm text-amber-700">
                      Please verify that the dosage and frequency match your current prescription. If
                      anything has changed, contact your eye care provider before requesting a refill.
                    </p>
                  </div>
                </div>
              </div>

              <label className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition">
                <input
                  type="checkbox"
                  checked={verifiedDosage}
                  onChange={(e) => setVerifiedDosage(e.target.checked)}
                  className="mt-1 w-5 h-5 text-emerald-600 rounded focus:ring-2 focus:ring-emerald-500"
                />
                <div>
                  <p className="font-medium text-gray-900">
                    I confirm that this medication information is correct
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    I understand that I should contact my provider if my dosage has changed
                  </p>
                </div>
              </label>
            </div>
          )}

          {/* Step 3: Choose Pharmacy */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-emerald-600" />
                Choose Pharmacy
              </h2>
              <p className="text-gray-600 mb-6">
                Select where you would like to pick up your medication
              </p>

              <div className="space-y-4">
                {mockPharmacies.map((pharmacy) => (
                  <div
                    key={pharmacy.id}
                    onClick={() => setSelectedPharmacy(pharmacy)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedPharmacy?.id === pharmacy.id
                        ? "border-emerald-500 bg-emerald-50"
                        : "border-gray-200 hover:border-emerald-300"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">{pharmacy.name}</h3>
                      {pharmacy.preferred && (
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded">
                          Preferred
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{pharmacy.address}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Phone:</span>
                        <p className="font-medium text-gray-900">{pharmacy.phone}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Distance:</span>
                        <p className="font-medium text-gray-900">{pharmacy.distance}</p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mt-2">
                      <Clock className="w-3 h-3 inline mr-1" />
                      {pharmacy.hours}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Special Instructions */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <FileText className="w-6 h-6 text-emerald-600" />
                Special Instructions (Optional)
              </h2>
              <p className="text-gray-600 mb-6">
                Add any special instructions or notes for your pharmacy
              </p>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Instructions
                </label>
                <textarea
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  rows={6}
                  placeholder="Example: Please text me when ready for pickup, I prefer to pick up in the morning, etc."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-2">
                  {specialInstructions.length}/500 characters
                </p>
              </div>

              <div className="bg-blue-50 rounded-lg border border-blue-200 p-4">
                <h4 className="font-semibold text-blue-900 mb-2">Common Instructions</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Text me when ready",
                    "Call before pickup",
                    "Morning pickup preferred",
                    "Do not substitute",
                  ].map((instruction) => (
                    <button
                      key={instruction}
                      onClick={() => {
                        if (!specialInstructions.includes(instruction)) {
                          setSpecialInstructions(
                            specialInstructions
                              ? `${specialInstructions}${specialInstructions.endsWith(".") || specialInstructions.endsWith(",") ? "" : "."} ${instruction}.`
                              : `${instruction}.`
                          );
                        }
                      }}
                      className="px-3 py-1.5 bg-white border border-blue-300 text-blue-700 rounded text-sm hover:bg-blue-100 transition"
                    >
                      + {instruction}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Review & Submit */}
          {currentStep === 5 && selectedMedication && selectedPharmacy && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
                Review Your Refill Request
              </h2>
              <p className="text-gray-600 mb-6">
                Please review all details before submitting your refill request
              </p>

              <div className="space-y-4">
                {/* Medication Summary */}
                <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Medication</h3>
                  <p className="text-gray-900 font-medium">{selectedMedication.name}</p>
                  <p className="text-sm text-gray-600 mt-1">{selectedMedication.dosage}</p>
                  <p className="text-sm text-gray-600">{selectedMedication.frequency}</p>
                </div>

                {/* Pharmacy Summary */}
                <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Pharmacy</h3>
                  <p className="text-gray-900 font-medium">{selectedPharmacy.name}</p>
                  <p className="text-sm text-gray-600 mt-1">{selectedPharmacy.address}</p>
                  <p className="text-sm text-gray-600">{selectedPharmacy.phone}</p>
                </div>

                {/* Special Instructions */}
                {specialInstructions && (
                  <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
                    <h3 className="font-semibold text-gray-900 mb-3">Special Instructions</h3>
                    <p className="text-sm text-gray-700">{specialInstructions}</p>
                  </div>
                )}

                {/* Processing Time */}
                <div className="bg-blue-50 rounded-lg border border-blue-200 p-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-blue-900 mb-1">Processing Time</h4>
                      <p className="text-sm text-blue-700">
                        Your prescription will typically be ready within 2-4 hours. You'll receive a
                        text/email notification when it's ready for pickup.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Confirmation */}
          {currentStep === 6 && requestSubmitted && selectedMedication && selectedPharmacy && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-emerald-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Refill Request Submitted!</h2>
              <p className="text-gray-600 mb-8">
                Your prescription refill request has been successfully submitted
              </p>

              <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 max-w-md mx-auto mb-6">
                <div className="space-y-4 text-left">
                  <div>
                    <span className="text-sm text-gray-600">Confirmation Number</span>
                    <p className="font-mono font-semibold text-gray-900 text-lg">
                      RX-{Math.random().toString(36).substring(2, 10).toUpperCase()}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Medication</span>
                    <p className="font-medium text-gray-900">{selectedMedication.name}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Pharmacy</span>
                    <p className="font-medium text-gray-900">{selectedPharmacy.name}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Estimated Ready Time</span>
                    <p className="font-medium text-gray-900">
                      {new Date(Date.now() + 3 * 60 * 60 * 1000).toLocaleString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => window.location.href = "/dashboard/prescriptions"}
                  className="w-full max-w-xs mx-auto block px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium"
                >
                  View All Prescriptions
                </button>
                <button
                  onClick={() => {
                    setCurrentStep(1);
                    setSelectedMedication(null);
                    setVerifiedDosage(false);
                    setSelectedPharmacy(null);
                    setSpecialInstructions("");
                    setRequestSubmitted(false);
                  }}
                  className="w-full max-w-xs mx-auto block px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium"
                >
                  Request Another Refill
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        {currentStep < 6 && (
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition ${
                currentStep === 1
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </button>

            {currentStep < 5 ? (
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition ${
                  canProceed()
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                Continue
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium"
              >
                <Send className="w-5 h-5" />
                Submit Request
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
