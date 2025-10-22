"use client";

import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, startOfWeek, endOfWeek } from "date-fns";

export default function CalendarWidget() {
  const [currentDate, setCurrentDate] = useState(new Date(2022, 4, 1)); // May 2022 to match the design
  const [selectedDate, setSelectedDate] = useState(new Date(2022, 4, 10)); // May 10, 2022

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  return (
    <div className="bg-white rounded-2xl p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Upcoming appointment</h2>

      <div className="flex items-center justify-between mb-4">
        <button className="flex items-center gap-1 px-3 py-1 hover:bg-gray-100 rounded-lg transition">
          <span className="font-semibold text-gray-900">{format(currentDate, "MMMM yyyy")}</span>
          <ChevronDown className="w-4 h-4 text-gray-600" />
        </button>
        <div className="flex items-center gap-1">
          <button
            onClick={goToPreviousMonth}
            className="p-1 hover:bg-gray-100 rounded transition"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={goToNextMonth}
            className="p-1 hover:bg-gray-100 rounded transition"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-2">
        {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((day) => (
          <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => {
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isSelected = format(day, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd");
          const dayNumber = format(day, "d");

          return (
            <button
              key={index}
              onClick={() => setSelectedDate(day)}
              className={`
                h-10 rounded-lg flex items-center justify-center text-sm font-medium transition
                ${!isCurrentMonth ? "text-gray-300" : "text-gray-700"}
                ${isSelected ? "bg-emerald-600 text-white" : "hover:bg-gray-100"}
              `}
            >
              {dayNumber}
            </button>
          );
        })}
      </div>
    </div>
  );
}
