export const todaysEvents = [
  {
    id: 1,
    title: "Simple Ways to Live a Healthy Lifestyle",
    date: "13 May 2022",
    time: "10:00 AM",
    topics: 4,
    duration: "1 Hour 30 Min",
    speakers: 1,
    capacity: 56,
  },
  {
    id: 2,
    title: "The Ultimate Diet Plan for Beginner",
    date: "18 May 2022",
    time: "01:00 PM",
    topics: 12,
    duration: "2 Hours 45 Min",
    speakers: 2,
    capacity: 90,
  },
];

export const bloodPressureData = [
  { day: "Sunday", value: 75, label: "Sun" },
  { day: "Monday", value: 78, label: "Mon" },
  { day: "Tuesday", value: 82, label: "Tue" },
  { day: "Wednesday", value: 85, label: "Wed" },
  { day: "Thursday", value: 88, label: "Thu" },
  { day: "Friday", value: 84, label: "Fri" },
  { day: "Saturday", value: 80, label: "Sat" },
];

export const bloodPressureStats = {
  recent: { value: "80/120", date: "80/120 Recent Blood Pressure" },
  highest: { value: "94/128", date: "94/128 Highest Blood Pressure" },
  lowest: { value: "64/104", date: "64/104 Lowest Blood Pressure" },
};

export const upcomingAppointments = [
  {
    id: 1,
    time: "10:20 - 11:00",
    period: "AM",
    title: "Medical Checkup",
    doctor: "Dr Darlene Robertson",
  },
  {
    id: 2,
    time: "18:20 - 14:00",
    period: "AM",
    title: "Improve Stress Management",
    doctor: "Dr Esther Howard",
  },
];

export const linkedDevices = [
  {
    id: 1,
    name: "Smart Watch",
    model: "Amazfit Kratos",
    icon: "watch",
  },
  {
    id: 2,
    name: "Stethoscope",
    model: "Classic-S",
    icon: "stethoscope",
  },
];

export const navigationItems = [
  { id: "dashboard", label: "Dashboard", icon: "layout-grid", active: true },
  { id: "appointment", label: "Appointment", icon: "calendar", active: false },
  { id: "medical-report", label: "Medical Report", icon: "file-text", active: false },
  { id: "my-devices", label: "My Devices", icon: "smartphone", active: false },
  { id: "shop", label: "Shop", icon: "shopping-cart", active: false },
];
