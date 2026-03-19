"use client";

import { useState } from "react";
import { FloralIntro } from "@/components/FloralIntro";
import { FlowerVideoSection } from "@/components/FlowerVideoSection";
import { InvitationContent } from "@/components/InvitationContent";

const Index = () => {
  const [doorsOpen, setDoorsOpen] = useState(false);

  return (
    <>
      {!doorsOpen && (
        <FloralIntro
          onSkip={() => setDoorsOpen(true)}
        />
      )}
      <FlowerVideoSection isVisible={doorsOpen} />
      <InvitationContent />
    </>
  );
};

export default Index;