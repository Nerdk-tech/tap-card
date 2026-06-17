import React from "react";
import Navbar from "@/components/tapcard/Navbar";
import HeroSection from "@/components/tapcard/HeroSection";
import PvcIntroSection from "@/components/tapcard/PvcIntroSection";
import IdCardSection from "@/components/tapcard/IdCardSection";
import OverlaySection from "@/components/tapcard/OverlaySection";
import AntiCounterfeitSection from "@/components/tapcard/AntiCounterfeitSection";
import ComboCardSection from "@/components/tapcard/ComboCardSection";
import ReprintableSection from "@/components/tapcard/ReprintableSection";
import SpecialPvcSection from "@/components/tapcard/SpecialPvcSection";
import CraftsLink from "@/components/tapcard/CraftsLink";
import FinishesSection from "@/components/tapcard/FinishesSection";
import ChipCardsSection from "@/components/tapcard/ChipCardsSection";
import StainlessSteelSection from "@/components/tapcard/StainlessSteelSection";
import ApplicationsSection from "@/components/tapcard/ApplicationsSection";
import EnquiryForm from "@/components/tapcard/EnquiryForm";
import Footer from "@/components/tapcard/Footer";
import WhatsAppWidget from "@/components/tapcard/WhatsAppWidget";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <PvcIntroSection />
      <IdCardSection />
      <OverlaySection />
      <AntiCounterfeitSection />
      <ComboCardSection />
      <ReprintableSection />
      <SpecialPvcSection />
      <CraftsLink />
      <FinishesSection />
      <ChipCardsSection />
      <StainlessSteelSection />
      <ApplicationsSection />
      <EnquiryForm />
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}