
import React, { useState } from "react";
import Hero from "./components/Hero";
import Contact from "./components/RSVP";
import Footer from "./components/Footer";
import PebbleGate from "./components/PebbleGate";

export default function App() {
  const [invitationOpen, setInvitationOpen] = useState(false);

  return (
    <>
      {!invitationOpen && <PebbleGate onUnlock={() => setInvitationOpen(true)} />}
      {invitationOpen && (
        <>
          <Hero />
          <Contact />
          <Footer />
        </>
      )}
    </>
  );
}
