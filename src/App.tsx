import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FacilityZones } from './components/FacilityZones';
import { PricingPlans } from './components/PricingPlans';
import { ClassSchedule } from './components/ClassSchedule';
import { FitnessCalculators } from './components/FitnessCalculators';
import { TrainersSection } from './components/TrainersSection';
import { Transformations } from './components/Transformations';
import { VirtualTourGallery } from './components/VirtualTourGallery';
import { AIFitnessCoach } from './components/AIFitnessCoach';
import { ContactLocation } from './components/ContactLocation';
import { Footer } from './components/Footer';
import { FreePassModal } from './components/FreePassModal';
import { QuickEnrollModal } from './components/QuickEnrollModal';

export default function App() {
  const [isFreePassOpen, setIsFreePassOpen] = useState(false);
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);
  const [enrollPlanId, setEnrollPlanId] = useState<string>('gold');
  const [activeSection, setActiveSection] = useState('home');

  const handleOpenEnroll = (planId: string = 'gold') => {
    setEnrollPlanId(planId);
    setIsEnrollOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#090D14] text-slate-100 selection:bg-amber-500 selection:text-black">
      
      {/* Top Header & Sticky Navigation */}
      <Navbar
        onOpenFreePass={() => setIsFreePassOpen(true)}
        onOpenEnroll={handleOpenEnroll}
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <Hero
          onOpenFreePass={() => setIsFreePassOpen(true)}
          onOpenEnroll={handleOpenEnroll}
        />

        {/* 2. 6 Training Zones & Facilities */}
        <FacilityZones
          onOpenFreePass={() => setIsFreePassOpen(true)}
        />

        {/* 3. Membership Plans & Transparent Pricing */}
        <PricingPlans
          onOpenEnroll={handleOpenEnroll}
          onOpenFreePass={() => setIsFreePassOpen(true)}
        />

        {/* 4. Weekly Class Schedule & Spot Booking */}
        <ClassSchedule
          onOpenFreePass={() => setIsFreePassOpen(true)}
        />

        {/* 5. Scientific Fitness Tools: BMR, Indian Macros & 1RM Estimator */}
        <FitnessCalculators />

        {/* 6. Certified Elite Trainers */}
        <TrainersSection
          onOpenFreePass={() => setIsFreePassOpen(true)}
        />

        {/* 7. Member Transformation Stories & Google Reviews */}
        <Transformations
          onOpenFreePass={() => setIsFreePassOpen(true)}
        />

        {/* 8. Virtual Photo Gallery & Lightbox */}
        <VirtualTourGallery />

        {/* 9. AI Fitness & Indian Nutrition Coach (Coach HR) */}
        <AIFitnessCoach />

        {/* 10. Contact, Location, Map & FAQs */}
        <ContactLocation />
      </main>

      {/* Footer */}
      <Footer
        onOpenFreePass={() => setIsFreePassOpen(true)}
        onOpenEnroll={handleOpenEnroll}
      />

      {/* Interactive Free 1-Day VIP Pass Generator Modal */}
      <FreePassModal
        isOpen={isFreePassOpen}
        onClose={() => setIsFreePassOpen(false)}
      />

      {/* Quick Plan Enrollment / Checkout Modal */}
      <QuickEnrollModal
        isOpen={isEnrollOpen}
        onClose={() => setIsEnrollOpen(false)}
        selectedPlanId={enrollPlanId}
      />

    </div>
  );
}
