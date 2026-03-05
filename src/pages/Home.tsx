import React from 'react';
import Navbar from '../components/landing/Navbar';
import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import CareerExplorer from '../components/landing/CareerExplorer';
import DashboardPromo from '../components/landing/DashboardPromo';
import Pathway from '../components/landing/Pathway';
import StudentStories from '../components/landing/StudentStories';
import CoverageSnapshot from '../components/landing/CoverageSnapshot';
import CTA from '../components/landing/CTA';
import Footer from '../components/landing/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <CareerExplorer />
      <DashboardPromo />
      <Pathway />
      <StudentStories />
      <CoverageSnapshot />
      <CTA />
      <Footer />
    </div>
  );
}

