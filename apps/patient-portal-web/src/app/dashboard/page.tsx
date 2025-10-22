"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import WelcomeProfileCard from './components/widgets/WelcomeProfileCard';
import UpcomingAppointmentCard from './components/widgets/UpcomingAppointmentCard';
import LabResultsCard from './components/widgets/LabResultsCard';
import PrescriptionsCard from './components/widgets/PrescriptionsCard';
import MessagesCard from './components/widgets/MessagesCard';
import BillingSnapshotCard from './components/widgets/BillingSnapshotCard';
import InsuranceSnapshotCard from './components/widgets/InsuranceSnapshotCard';
import PharmacyOrdersCard from './components/widgets/PharmacyOrdersCard';
import OpticalShopCard from './components/widgets/OpticalShopCard';
import LinkedDevicesCard from './components/widgets/LinkedDevicesCard';
import HealthTrendChart from './components/widgets/HealthTrendChart';
import EducationCard from './components/widgets/EducationCard';

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/check-session');
        if (!response.ok) {
          router.push('/auth');
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        router.push('/auth');
      }
    };

    checkAuth();
  }, [router]);

  return (
    <div className="p-4 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-2">
          <WelcomeProfileCard />
        </div>
        
        <div className="lg:col-span-1">
          <MessagesCard />
        </div>

        <div className="lg:col-span-2">
          <UpcomingAppointmentCard />
        </div>

        <div className="lg:col-span-1">
          <BillingSnapshotCard />
        </div>

        <div className="lg:col-span-1">
          <LabResultsCard />
        </div>

        <div className="lg:col-span-1">
          <PrescriptionsCard />
        </div>

        <div className="lg:col-span-1">
          <InsuranceSnapshotCard />
        </div>

        <div className="lg:col-span-2">
          <HealthTrendChart />
        </div>

        <div className="lg:col-span-1">
          <PharmacyOrdersCard />
        </div>

        <div className="lg:col-span-1">
          <OpticalShopCard />
        </div>

        <div className="lg:col-span-1">
          <LinkedDevicesCard />
        </div>

        <div className="lg:col-span-1">
          <EducationCard />
        </div>
      </div>
    </div>
  );
}
