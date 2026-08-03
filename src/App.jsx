
import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/ourStory";
import Skills from "./components/ceremony";
import Projects from "./components/WeddingDetails";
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
          <Navbar />
          <Hero />
          <Projects />
          <Contact />
          <Footer />
        </>
      )}
    </>
  );
}
