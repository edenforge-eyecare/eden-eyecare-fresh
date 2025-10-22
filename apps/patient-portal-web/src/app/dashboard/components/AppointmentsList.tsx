"use client";

interface Appointment {
  id: number;
  time: string;
  period: string;
  title: string;
  doctor: string;
}

interface AppointmentsListProps {
  appointments: Appointment[];
}

export default function AppointmentsList({ appointments }: AppointmentsListProps) {
  return (
    <div className="space-y-4 mt-6">
      {appointments.map((appointment) => (
        <div key={appointment.id} className="border-l-4 border-emerald-600 bg-emerald-50 rounded-r-xl p-4">
          <div className="flex items-start gap-3">
            <div className="text-center">
              <div className="text-lg font-bold text-gray-900">{appointment.time}</div>
              <div className="text-xs text-gray-500">{appointment.period}</div>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">{appointment.title}</h3>
              <p className="text-sm text-gray-600">{appointment.doctor}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
