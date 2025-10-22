'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, User, Video, Navigation, X, Calendar as CalendarIcon, ChevronRight, ChevronLeft, AlertCircle, Building2, Loader2, IndianRupee } from 'lucide-react';
import { toast } from 'sonner';
import { appointmentService } from '../../../../lib/api/appointmentService';
import { getCurrentUser } from '../../../../lib/api/userService';
import { PATIENT_TYPES } from '../../../../lib/constants/patientTypes';
import type { 
  Branch, 
  BranchDoctor, 
  AppointmentDetails, 
  DailyAvailability,
  CostEstimate,
  PatientType 
} from '../../../../lib/types/appointment';

type TabType = 'upcoming' | 'past' | 'cancelled';
type BookingStep = 1 | 2 | 3 | 4 | 5 | 6;

const statusColors = {
  scheduled: 'bg-emerald-100 text-emerald-700 border-emerald-300',
  completed: 'bg-blue-100 text-blue-700 border-blue-300',
  cancelled: 'bg-red-100 text-red-700 border-red-300',
  'no-show': 'bg-gray-100 text-gray-700 border-gray-300',
};

export default function AppointmentsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('upcoming');
  const [appointments, setAppointments] = useState<AppointmentDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [patientId, setPatientId] = useState<string>('');
  
  // Booking modal state
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingStep, setBookingStep] = useState<BookingStep>(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  
  // Action modals
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentDetails | null>(null);
  
  // Master data
  const [branches, setBranches] = useState<Branch[]>([]);
  const [doctors, setDoctors] = useState<BranchDoctor[]>([]);
  const [specialties, setSpecialties] = useState<string[]>([]);
  
  // Booking form state
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('');
  const [selectedDoctor, setSelectedDoctor] = useState<BranchDoctor | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedPatientType, setSelectedPatientType] = useState<PatientType>('General');
  const [appointmentReason, setAppointmentReason] = useState<string>('');
  const [appointmentNotes, setAppointmentNotes] = useState<string>('');
  
  // Availability & cost
  const [availability, setAvailability] = useState<DailyAvailability | null>(null);
  const [costEstimate, setCostEstimate] = useState<CostEstimate | null>(null);
  const [loadingAvailability, setLoadingAvailability] = useState(false);
  const [loadingCost, setLoadingCost] = useState(false);

  // Fetch current user and appointments on mount
  useEffect(() => {
    async function loadUserAndAppointments() {
      try {
        const userResponse = await getCurrentUser();
        if (!userResponse.success || !userResponse.data) {
          toast.error('Please log in to view appointments');
          window.location.href = '/auth';
          return;
        }
        
        setPatientId(userResponse.data.patientId);
        await fetchAppointments(userResponse.data.patientId);
      } catch (error) {
        toast.error('Failed to load user data');
      } finally {
        setLoading(false);
      }
    }
    
    loadUserAndAppointments();
  }, []);

  // Fetch appointments
  const fetchAppointments = async (patId: string) => {
    try {
      const response = await appointmentService.getPatientAppointments(patId);
      if (response.success && response.data) {
        setAppointments(response.data);
      } else {
        toast.error(response.error || 'Failed to load appointments');
      }
    } catch (error) {
      toast.error('Error loading appointments');
    }
  };

  // Fetch branches when booking modal opens
  useEffect(() => {
    if (showBookingModal && branches.length === 0) {
      fetchBranches();
    }
  }, [showBookingModal]);

  const fetchBranches = async () => {
    setBookingLoading(true);
    try {
      const response = await appointmentService.getBranches();
      console.log('Branches API response:', response);
      if (response.success && response.data) {
        console.log('Branches data:', response.data);
        const activeBranches = response.data.filter(b => b.isActive);
        console.log('Active branches after filter:', activeBranches);
        setBranches(activeBranches);
      } else {
        console.error('Branches API failed:', response.error);
        toast.error(response.error || 'Failed to load branches');
      }
    } catch (error) {
      console.error('Branches fetch error:', error);
      toast.error('Error loading branches');
    } finally {
      setBookingLoading(false);
    }
  };

  // Fetch doctors when branch is selected
  useEffect(() => {
    if (selectedBranch) {
      fetchDoctors(selectedBranch.id);
    }
  }, [selectedBranch]);

  const fetchDoctors = async (branchId: number) => {
    setBookingLoading(true);
    try {
      const response = await appointmentService.getBranchDoctors(branchId);
      console.log('Doctors API response:', response);
      if (response.success && response.data) {
        console.log('Doctors data:', response.data);
        setDoctors(response.data);
        
        // Extract unique specializations
        const uniqueSpecialties = Array.from(
          new Set(response.data.map(d => d.specialization))
        ).sort();
        console.log('Unique specialties extracted:', uniqueSpecialties);
        setSpecialties(uniqueSpecialties);
      } else {
        console.error('Doctors API failed:', response.error);
        toast.error(response.error || 'Failed to load doctors');
      }
    } catch (error) {
      console.error('Doctors fetch error:', error);
      toast.error('Error loading doctors');
    } finally {
      setBookingLoading(false);
    }
  };

  // Fetch availability when doctor and date are selected
  useEffect(() => {
    if (selectedDoctor && selectedBranch && selectedDate) {
      fetchAvailability();
    }
  }, [selectedDoctor, selectedBranch, selectedDate]);

  const fetchAvailability = async () => {
    if (!selectedDoctor || !selectedBranch || !selectedDate) return;
    
    setLoadingAvailability(true);
    try {
      const response = await appointmentService.getDoctorAvailability(
        selectedDoctor.doctorId,
        selectedBranch.id,
        selectedDate
      );
      
      if (response.success && response.data) {
        setAvailability(response.data);
      } else {
        toast.error(response.error || 'Failed to load availability');
        setAvailability(null);
      }
    } catch (error) {
      toast.error('Error loading availability');
      setAvailability(null);
    } finally {
      setLoadingAvailability(false);
    }
  };

  // Fetch cost estimate when patient type is selected
  useEffect(() => {
    if (selectedDoctor && selectedBranch && selectedPatientType) {
      fetchCostEstimate();
    }
  }, [selectedDoctor, selectedBranch, selectedPatientType]);

  const fetchCostEstimate = async () => {
    if (!selectedDoctor || !selectedBranch) return;
    
    setLoadingCost(true);
    try {
      const response = await appointmentService.estimateCost({
        doctorId: selectedDoctor.doctorId,
        patientType: selectedPatientType,
        branchId: selectedBranch.id,
      });
      
      if (response.success && response.data) {
        setCostEstimate(response.data);
      } else {
        setCostEstimate(null);
      }
    } catch (error) {
      setCostEstimate(null);
    } finally {
      setLoadingCost(false);
    }
  };

  const filterAppointments = (tab: TabType) => {
    switch (tab) {
      case 'upcoming':
        return appointments.filter(apt => apt.status === 'scheduled');
      case 'past':
        return appointments.filter(apt => apt.status === 'completed');
      case 'cancelled':
        return appointments.filter(apt => apt.status === 'cancelled' || apt.status === 'no-show');
      default:
        return [];
    }
  };

  const filteredAppointments = filterAppointments(activeTab);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const formatTime = (timeString: string) => {
    // Convert HH:mm format to 12-hour format
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    return maxDate.toISOString().split('T')[0];
  };

  const filteredDoctors = selectedSpecialty 
    ? doctors.filter(doc => doc.specialization === selectedSpecialty)
    : [];

  const handleBookAppointment = async () => {
    if (!patientId || !selectedDoctor || !selectedBranch || !selectedDate || !selectedTime || !appointmentReason) {
      toast.error('Please complete all required fields');
      return;
    }

    setBookingLoading(true);
    try {
      const response = await appointmentService.bookAppointment({
        patientId,
        doctorId: selectedDoctor.doctorId,
        branchId: selectedBranch.id,
        appointmentDate: selectedDate,
        appointmentTime: selectedTime,
        patientType: selectedPatientType,
        reason: appointmentReason,
        notes: appointmentNotes || undefined,
      });

      if (response.success && response.data) {
        toast.success('Appointment Booked!', {
          description: `Your appointment has been confirmed for ${formatDate(selectedDate)} at ${formatTime(selectedTime)}`,
        });
        
        // Refresh appointments list
        await fetchAppointments(patientId);
        
        // Reset and close modal
        resetBookingForm();
        setShowBookingModal(false);
      } else {
        toast.error(response.error || 'Failed to book appointment');
      }
    } catch (error) {
      toast.error('Error booking appointment');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleReschedule = async () => {
    if (!selectedAppointment || !patientId || !selectedDate || !selectedTime) return;

    setBookingLoading(true);
    try {
      const response = await appointmentService.rescheduleAppointment(
        selectedAppointment.id,
        patientId,
        {
          newAppointmentDate: selectedDate,
          newAppointmentTime: selectedTime,
        }
      );

      if (response.success) {
        toast.success('Appointment Rescheduled', {
          description: `Moved to ${formatDate(selectedDate)} at ${formatTime(selectedTime)}`,
        });
        
        await fetchAppointments(patientId);
        setShowRescheduleModal(false);
        setSelectedAppointment(null);
        setSelectedDate('');
        setSelectedTime('');
      } else {
        toast.error(response.error || 'Failed to reschedule appointment');
      }
    } catch (error) {
      toast.error('Error rescheduling appointment');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!selectedAppointment || !patientId) return;

    setBookingLoading(true);
    try {
      const response = await appointmentService.cancelAppointment(
        selectedAppointment.id,
        patientId
      );

      if (response.success) {
        toast.error('Appointment Cancelled', {
          description: `Your appointment with ${selectedAppointment.doctorName} has been cancelled.`,
        });
        
        await fetchAppointments(patientId);
        setShowCancelModal(false);
        setSelectedAppointment(null);
      } else {
        toast.error(response.error || 'Failed to cancel appointment');
      }
    } catch (error) {
      toast.error('Error cancelling appointment');
    } finally {
      setBookingLoading(false);
    }
  };

  const resetBookingForm = () => {
    setBookingStep(1);
    setSelectedBranch(null);
    setSelectedSpecialty('');
    setSelectedDoctor(null);
    setSelectedDate('');
    setSelectedTime('');
    setSelectedPatientType('General');
    setAppointmentReason('');
    setAppointmentNotes('');
    setAvailability(null);
    setCostEstimate(null);
  };

  const handleNextStep = () => {
    if (bookingStep < 6) {
      setBookingStep((bookingStep + 1) as BookingStep);
    }
  };

  const handlePrevStep = () => {
    if (bookingStep > 1) {
      setBookingStep((bookingStep - 1) as BookingStep);
    }
  };

  const canProceedToNextStep = () => {
    switch (bookingStep) {
      case 1:
        return selectedBranch !== null;
      case 2:
        return selectedSpecialty !== '';
      case 3:
        return selectedDoctor !== null;
      case 4:
        return selectedDate !== '' && selectedTime !== '';
      case 5:
        return appointmentReason.trim() !== '';
      case 6:
        return true; // Always allow confirmation if we reached this step
      default:
        return false;
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-emerald-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading appointments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Appointments</h1>
          <p className="text-gray-600">Manage your appointments and schedule new visits</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <div className="flex space-x-8 px-6" role="tablist">
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 ${
                  activeTab === 'upcoming'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
                role="tab"
                aria-selected={activeTab === 'upcoming'}
              >
                Upcoming
                {filterAppointments('upcoming').length > 0 && (
                  <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-emerald-100 text-emerald-700">
                    {filterAppointments('upcoming').length}
                  </span>
                )}
              </button>
              
              <button
                onClick={() => setActiveTab('past')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 ${
                  activeTab === 'past'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
                role="tab"
                aria-selected={activeTab === 'past'}
              >
                Past
              </button>
              
              <button
                onClick={() => setActiveTab('cancelled')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 ${
                  activeTab === 'cancelled'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
                role="tab"
                aria-selected={activeTab === 'cancelled'}
              >
                Cancelled
              </button>
            </div>
          </div>

          {/* Appointment Cards */}
          <div className="p-6">
            {filteredAppointments.length === 0 ? (
              <div className="text-center py-12">
                <CalendarIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No {activeTab} appointments
                </h3>
                <p className="text-gray-600 mb-6">
                  {activeTab === 'upcoming' 
                    ? "You don't have any upcoming appointments scheduled."
                    : activeTab === 'past'
                    ? "You don't have any past appointments."
                    : "You don't have any cancelled appointments."}
                </p>
                {activeTab === 'upcoming' && (
                  <button 
                    onClick={() => setShowBookingModal(true)}
                    className="h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center"
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Book Appointment
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredAppointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      {/* Left Section - Doctor & DateTime */}
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                            {appointment.doctorName.charAt(0)}
                          </div>
                          
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                              {appointment.doctorName}
                            </h3>
                            <p className="text-gray-600 mb-3">{appointment.specialty}</p>
                            
                            <div className="flex flex-wrap gap-4 text-sm">
                              <div className="flex items-center text-gray-700">
                                <Calendar className="w-4 h-4 mr-2 text-emerald-600" />
                                {formatDate(appointment.appointmentDate)}
                              </div>
                              <div className="flex items-center text-gray-700">
                                <Clock className="w-4 h-4 mr-2 text-emerald-600" />
                                {formatTime(appointment.appointmentTime)}
                              </div>
                              <div className="flex items-center text-gray-700">
                                <MapPin className="w-4 h-4 mr-2 text-emerald-600" />
                                {appointment.branchName}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Section - Status & Actions */}
                      <div className="flex flex-col items-start lg:items-end gap-3">
                        <span
                          className={`px-3 py-1 rounded-lg text-sm font-semibold border ${
                            statusColors[appointment.status as keyof typeof statusColors] || statusColors.scheduled
                          }`}
                        >
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </span>

                        {activeTab === 'upcoming' && appointment.status !== 'cancelled' && (
                          <div className="flex flex-wrap gap-2">
                            <button 
                              onClick={() => {
                                setSelectedAppointment(appointment);
                                setShowRescheduleModal(true);
                              }}
                              className="h-11 px-4 text-base border-2 border-emerald-500 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-all duration-200 inline-flex items-center justify-center"
                            >
                              Reschedule
                            </button>
                            
                            <button 
                              onClick={() => {
                                setSelectedAppointment(appointment);
                                setShowCancelModal(true);
                              }}
                              className="h-11 px-4 text-base border-2 border-red-500 text-red-600 font-semibold rounded-lg hover:bg-red-50 transition-all duration-200 inline-flex items-center justify-center"
                            >
                              <X className="w-4 h-4 mr-2" />
                              Cancel
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Book New Appointment Button - Fixed at bottom on mobile */}
        {filteredAppointments.length > 0 && activeTab === 'upcoming' && (
          <div className="fixed bottom-6 right-6 lg:static lg:mt-6 lg:flex lg:justify-center">
            <button 
              onClick={() => setShowBookingModal(true)}
              className="h-12 px-6 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg shadow-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center lg:h-11"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book New Appointment
            </button>
          </div>
        )}

        {/* Book Appointment Modal */}
        {showBookingModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-auto">
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">Book Appointment</h2>
                  <button
                    onClick={() => {
                      setShowBookingModal(false);
                      resetBookingForm();
                    }}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                {/* Progress Steps */}
                <div className="flex items-center justify-between">
                  {[1, 2, 3, 4, 5, 6].map((step) => (
                    <div key={step} className="flex items-center flex-1">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                        step <= bookingStep 
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white' 
                          : 'bg-gray-200 text-gray-500'
                      }`}>
                        {step}
                      </div>
                      {step < 6 && (
                        <div className={`flex-1 h-1 mx-2 ${
                          step < bookingStep ? 'bg-gradient-to-r from-emerald-500 to-teal-600' : 'bg-gray-200'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
                
                <p className="text-sm text-gray-600 mt-3">
                  {bookingStep === 1 && 'Select Branch'}
                  {bookingStep === 2 && 'Select Specialty'}
                  {bookingStep === 3 && 'Choose Doctor'}
                  {bookingStep === 4 && 'Pick Date & Time'}
                  {bookingStep === 5 && 'Select Patient Type'}
                  {bookingStep === 6 && 'Review & Confirm'}
                </p>
              </div>

              {/* Modal Body */}
              <div className="p-6">
                {/* Step 1: Select Branch */}
                {bookingStep === 1 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Branch</h3>
                    {bookingLoading ? (
                      <div className="flex justify-center py-12">
                        <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {branches.map((branch) => (
                          <div
                            key={branch.id}
                            onClick={() => setSelectedBranch(branch)}
                            className={`border-2 rounded-xl p-5 cursor-pointer transition-all duration-200 ${
                              selectedBranch?.id === branch.id
                                ? 'border-emerald-500 bg-emerald-50'
                                : 'border-gray-200 hover:border-emerald-300'
                            }`}
                          >
                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center flex-shrink-0">
                                <Building2 className="w-6 h-6 text-white" />
                              </div>
                              <div className="flex-1">
                                <h4 className="text-base font-semibold text-gray-900 mb-1">{branch.name}</h4>
                                <p className="text-sm text-gray-600 mb-2">{branch.address}, {branch.city}</p>
                                <div className="flex items-center gap-4 text-sm text-gray-700">
                                  <span>📞 {branch.phone}</span>
                                  <span>🕒 {branch.timingsStart} - {branch.timingsEnd}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Step 2: Select Specialty */}
                {bookingStep === 2 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Specialty</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {specialties.map((specialty) => (
                        <div
                          key={specialty}
                          onClick={() => setSelectedSpecialty(specialty)}
                          className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-200 ${
                            selectedSpecialty === specialty
                              ? 'border-emerald-500 bg-emerald-50'
                              : 'border-gray-200 hover:border-emerald-300'
                          }`}
                        >
                          <span className="text-base font-semibold text-gray-900">{specialty}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: Select Doctor */}
                {bookingStep === 3 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Doctor</h3>
                    <div className="space-y-4">
                      {filteredDoctors.map((doctor) => (
                        <div
                          key={doctor.doctorId}
                          onClick={() => setSelectedDoctor(doctor)}
                          className={`border-2 rounded-xl p-5 cursor-pointer transition-all duration-200 ${
                            selectedDoctor?.doctorId === doctor.doctorId
                              ? 'border-emerald-500 bg-emerald-50'
                              : 'border-gray-200 hover:border-emerald-300'
                          }`}
                        >
                          <div className="flex items-start gap-4">
                            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                              {doctor.doctorName.charAt(0)}
                            </div>
                            <div className="flex-1">
                              <h4 className="text-base font-semibold text-gray-900 mb-1">{doctor.doctorName}</h4>
                              <p className="text-sm text-gray-600 mb-2">{doctor.specialization}</p>
                              <div className="flex items-center gap-4 text-sm text-gray-700">
                                <span>🎓 {doctor.education}</span>
                                <span>📅 {doctor.yearsExperience} years exp.</span>
                                <span>₹{doctor.consultationFee}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 4: Select Date & Time */}
                {bookingStep === 4 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Pick Date & Time</h3>
                    
                    <div className="mb-6">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Select Date
                      </label>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={getMinDate()}
                        max={getMaxDate()}
                        className="w-full h-12 px-4 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none text-base"
                      />
                    </div>

                    {selectedDate && (
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Select Time Slot
                        </label>
                        
                        {loadingAvailability ? (
                          <div className="flex justify-center py-12">
                            <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
                          </div>
                        ) : availability && availability.isAvailable ? (
                          <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                            {availability.slots.map((slot) => (
                              <button
                                key={slot.time}
                                onClick={() => slot.isAvailable && setSelectedTime(slot.time)}
                                disabled={!slot.isAvailable}
                                className={`h-11 px-3 text-sm font-semibold rounded-lg transition-all duration-200 ${
                                  selectedTime === slot.time
                                    ? 'bg-emerald-600 text-white'
                                    : slot.isAvailable
                                    ? 'border-2 border-gray-200 text-gray-700 hover:border-emerald-500'
                                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                }`}
                              >
                                {formatTime(slot.time)}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-8">
                            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                            <p className="text-gray-600">
                              {availability?.reason || 'No slots available for this date'}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Step 5: Select Patient Type */}
                {bookingStep === 5 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Patient Type</h3>
                    <div className="space-y-3">
                      {PATIENT_TYPES.map((type) => (
                        <div
                          key={type.value}
                          onClick={() => setSelectedPatientType(type.value)}
                          className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-200 ${
                            selectedPatientType === type.value
                              ? 'border-emerald-500 bg-emerald-50'
                              : 'border-gray-200 hover:border-emerald-300'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <h4 className="text-base font-semibold text-gray-900 mb-1">{type.label}</h4>
                              <p className="text-sm text-gray-600">{type.description}</p>
                            </div>
                            {type.coveragePercentage > 0 && (
                              <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold">
                                {type.coveragePercentage}% covered
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 6: Review & Confirm */}
                {bookingStep === 6 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Review & Confirm</h3>
                    
                    {/* Summary */}
                    <div className="bg-gray-50 rounded-xl p-5 mb-6">
                      <div className="grid gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Branch</p>
                          <p className="font-semibold text-gray-900">{selectedBranch?.name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Doctor</p>
                          <p className="font-semibold text-gray-900">{selectedDoctor?.doctorName}</p>
                          <p className="text-sm text-gray-600">{selectedDoctor?.specialization}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Date & Time</p>
                          <p className="font-semibold text-gray-900">
                            {formatDate(selectedDate)} at {formatTime(selectedTime)}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Patient Type</p>
                          <p className="font-semibold text-gray-900">{selectedPatientType}</p>
                        </div>
                        
                        {/* Cost Estimate */}
                        {loadingCost ? (
                          <div className="flex items-center gap-2">
                            <Loader2 className="w-4 h-4 text-emerald-600 animate-spin" />
                            <p className="text-sm text-gray-600">Calculating cost...</p>
                          </div>
                        ) : costEstimate && (
                          <div className="border-t pt-4">
                            <p className="text-sm text-gray-600 mb-2">Cost Breakdown</p>
                            <div className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Service Charge:</span>
                                <span className="font-semibold">₹{costEstimate.serviceCharge.toFixed(2)}</span>
                              </div>
                              {costEstimate.schemeDiscount > 0 && (
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">Scheme Discount ({costEstimate.discountPercentage}%):</span>
                                  <span className="font-semibold text-emerald-600">-₹{costEstimate.schemeDiscount.toFixed(2)}</span>
                                </div>
                              )}
                              <div className="flex justify-between text-base font-bold pt-2 border-t">
                                <span>You Pay:</span>
                                <span className="text-emerald-600">₹{costEstimate.patientPayable.toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Reason & Notes */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Reason for Visit <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          value={appointmentReason}
                          onChange={(e) => setAppointmentReason(e.target.value)}
                          placeholder="E.g., Routine eye checkup, Vision problems, Eye pain..."
                          className="w-full h-24 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none text-base resize-none"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Additional Notes (Optional)
                        </label>
                        <textarea
                          value={appointmentNotes}
                          onChange={(e) => setAppointmentNotes(e.target.value)}
                          placeholder="Any additional information for the doctor..."
                          className="w-full h-20 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none text-base resize-none"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6">
                <div className="flex justify-between gap-4">
                  <button
                    onClick={handlePrevStep}
                    disabled={bookingStep === 1 || bookingLoading}
                    className="h-11 px-6 text-base border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-5 h-5 inline mr-2" />
                    Back
                  </button>

                  {bookingStep < 6 ? (
                    <button
                      onClick={handleNextStep}
                      disabled={!canProceedToNextStep() || bookingLoading}
                      className="h-11 px-6 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
                    >
                      Next
                      <ChevronRight className="w-5 h-5 inline ml-2" />
                    </button>
                  ) : (
                    <button
                      onClick={handleBookAppointment}
                      disabled={!canProceedToNextStep() || bookingLoading}
                      className="h-11 px-6 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
                    >
                      {bookingLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Booking...
                        </>
                      ) : (
                        <>
                          <Calendar className="w-5 h-5 mr-2" />
                          Confirm Booking
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Reschedule Modal */}
        {showRescheduleModal && selectedAppointment && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Reschedule Appointment</h3>
              
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">New Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={getMinDate()}
                  max={getMaxDate()}
                  className="w-full h-12 px-4 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">New Time</label>
                <input
                  type="time"
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full h-12 px-4 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowRescheduleModal(false);
                    setSelectedDate('');
                    setSelectedTime('');
                  }}
                  className="flex-1 h-11 px-4 text-base border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReschedule}
                  disabled={!selectedDate || !selectedTime || bookingLoading}
                  className="flex-1 h-11 px-4 text-base bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 disabled:opacity-50"
                >
                  {bookingLoading ? 'Rescheduling...' : 'Confirm'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Cancel Modal */}
        {showCancelModal && selectedAppointment && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Cancel Appointment</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to cancel your appointment with {selectedAppointment.doctorName} on {formatDate(selectedAppointment.appointmentDate)}?
              </p>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowCancelModal(false)}
                  className="flex-1 h-11 px-4 text-base border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50"
                >
                  Keep Appointment
                </button>
                <button
                  onClick={handleCancel}
                  disabled={bookingLoading}
                  className="flex-1 h-11 px-4 text-base bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 disabled:opacity-50"
                >
                  {bookingLoading ? 'Cancelling...' : 'Yes, Cancel'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
