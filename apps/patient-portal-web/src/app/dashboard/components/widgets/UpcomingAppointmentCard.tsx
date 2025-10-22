'use client';

import { Calendar, Clock, MapPin, Video, ChevronRight, X, Navigation } from 'lucide-react';
import { useEffect, useState } from 'react';
import { appointmentsStorage } from '../../../../../lib/localStorage';
import type { Appointment } from '../../../../../lib/mockData';

export default function UpcomingAppointmentCard() {
  const [nextAppointment, setNextAppointment] = useState<Appointment | null>(null);

  useEffect(() => {
    const appointments = appointmentsStorage.getAll();
    const upcoming = appointments
      .filter(apt => apt.status === 'upcoming')
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    if (upcoming.length > 0) {
      setNextAppointment(upcoming[0]);
    }
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (!nextAppointment) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
            <Calendar className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Upcoming Appointments</h3>
            <p className="text-sm text-gray-500">No appointments scheduled</p>
          </div>
        </div>
        <button className="w-full h-11 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition font-medium text-base">
          Schedule Appointment
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
            <Calendar className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Next Appointment</h3>
            <p className="text-sm text-gray-600">{nextAppointment.type === 'teleconsult' ? 'Virtual' : 'In-Person'} Visit</p>
          </div>
        </div>
        {nextAppointment.doctorPhoto && (
          <img
            src={nextAppointment.doctorPhoto}
            alt={nextAppointment.doctorName}
            className="w-12 h-12 rounded-full object-cover border-2 border-white shadow"
          />
        )}
      </div>

      <div className="bg-white rounded-lg p-4 mb-4 space-y-3">
        <div>
          <p className="font-semibold text-gray-900">{nextAppointment.doctorName}</p>
          <p className="text-sm text-gray-600">{nextAppointment.doctorSpecialty}</p>
        </div>

        <div className="flex items-center gap-2 text-gray-700">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span className="text-sm">{formatDate(nextAppointment.date)}</span>
        </div>

        <div className="flex items-center gap-2 text-gray-700">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-sm">{nextAppointment.time}</span>
        </div>

        {nextAppointment.location && (
          <div className="flex items-start gap-2 text-gray-700">
            <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
            <span className="text-sm flex-1">{nextAppointment.location}</span>
          </div>
        )}

        {nextAppointment.reason && (
          <div className="pt-3 border-t border-gray-100">
            <p className="text-xs text-gray-500 mb-1">Reason for visit</p>
            <p className="text-sm text-gray-700">{nextAppointment.reason}</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button className="h-11 flex items-center justify-center gap-2 text-emerald-600 bg-white hover:bg-emerald-50 font-medium text-sm rounded-lg transition border border-emerald-200">
          <ChevronRight className="w-4 h-4" />
          View Details
        </button>
        {nextAppointment.type === 'teleconsult' ? (
          <button className="h-11 flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition font-medium text-sm shadow-md">
            <Video className="w-4 h-4" />
            Join Meeting
          </button>
        ) : (
          <button className="h-11 flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition font-medium text-sm shadow-md">
            <Navigation className="w-4 h-4" />
            Directions
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2 mt-2">
        <button className="h-11 text-gray-600 hover:text-gray-700 hover:bg-white/50 font-medium text-sm rounded-lg transition">
          Reschedule
        </button>
        <button className="h-11 text-red-600 hover:text-red-700 hover:bg-red-50 font-medium text-sm rounded-lg transition flex items-center justify-center gap-2">
          <X className="w-4 h-4" />
          Cancel
        </button>
      </div>
    </div>
  );
}
