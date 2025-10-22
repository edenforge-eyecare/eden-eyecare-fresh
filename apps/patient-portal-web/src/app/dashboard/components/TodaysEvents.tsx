"use client";

import { Calendar, Clock, Users, MessageSquare } from "lucide-react";

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  topics: number;
  duration: string;
  speakers: number;
  capacity: number;
}

interface TodaysEventsProps {
  events: Event[];
}

export default function TodaysEvents({ events }: TodaysEventsProps) {
  return (
    <div className="bg-white rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Today's Events</h2>
          <p className="text-sm text-gray-500">17 events on all activities</p>
        </div>
        <button className="text-emerald-600 font-medium hover:text-emerald-700 transition text-sm">
          See All
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {events.map((event) => (
          <div
            key={event.id}
            className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition"
          >
            <h3 className="font-semibold text-gray-900 mb-3">{event.title}</h3>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{event.date}, {event.time}</span>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <MessageSquare className="w-4 h-4" />
                  <span>{event.topics} Topics</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{event.duration}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{event.speakers} Speaker</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{event.capacity} Capacity</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 h-11 px-4 border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 transition font-medium text-base">
                Detail
              </button>
              <button className="flex-1 h-11 px-4 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium text-base">
                Join Event
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
