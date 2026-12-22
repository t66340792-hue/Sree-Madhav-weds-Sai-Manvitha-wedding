import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { SectionOneIntro } from "@/components/sections/SectionOneIntro";
import { SectionCoupleBoxes } from "@/components/wedding-invitation/SectionCoupleBoxes";
import { SectionVenues } from "@/components/wedding-invitation/SectionVenues";
import { WeddingEventVideoSection } from "@/components/wedding-invitation/WeddingEventVideoSection";
import { SectionWeddingCountdown } from "@/components/wedding-invitation/SectionWeddingCountdown";
import { GuestRSVPForm } from "@/components/wedding-invitation/GuestRSVPForm";
import { BackgroundMusic } from "@/components/wedding-invitation/BackgroundMusic";
import { RosePetalsShower } from "@/components/wedding-invitation/RosePetalsShower";
import { Navigation } from "@/components/Navigation";
import { weddingData } from "@/config/wedding";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [hasStartedIntro, setHasStartedIntro] = useState(false);
  const [canScroll, setCanScroll] = useState(false);

  // Guarantee that on every fresh load or page refresh, it starts strictly from 0 (1-vid and Tap to Open)
  useEffect(() => {
    // 1. Disable browser's automatic scroll restoration
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // 2. Clear any lingering URL hashes (e.g. #countdown, #rsvp) that cause auto-jump
    if (typeof window !== "undefined" && window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }

    // 3. Immediately reset scroll position to the top
    window.scrollTo(0, 0);

    // Secondary reset after render to overcome any browser race conditions
    const rafId = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
    });

    const onBeforeUnload = () => {
      window.scrollTo(0, 0);
    };
    window.addEventListener("beforeunload", onBeforeUnload);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, []);

  // Unlock scrolling 4 seconds after the guest taps "Tap to Open"
  useEffect(() => {
    if (!hasStartedIntro || canScroll) return;

    const timer = window.setTimeout(() => {
      setCanScroll(true);
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [hasStartedIntro, canScroll]);

  // Strictly lock scrolling from page load until 4s after "Tap to Open"
  useEffect(() => {
    if (!canScroll) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      document.body.style.touchAction = "none";
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.body.style.touchAction = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [canScroll]);

  const handleVideoOneFinish = () => {
    setCanScroll(true);
  };

  return (
    <div className="relative w-full bg-[#F9F7DE] font-body text-[#3b2314] overflow-x-clip selection:bg-[#d4af37]/30 selection:text-[#3b2314]">
      {/* Background Music Player & Floating Music Controller (plays music.mp3 after tap, loops continuously) */}
      <BackgroundMusic hasStarted={hasStartedIntro} />

      {/* Rose Petals Showering Gracefully Across Entire Website — subtle, elegant quantity */}
      <RosePetalsShower active={canScroll} count={16} />

      {/* Floating Section Navigation (removed on 1v, visible only after scrolling into celebration events) */}
      <Navigation hasFinishedIntro={canScroll} />

      <main className="w-full flex flex-col">
        {/* 1. Website Opening – 1v with "Tap to Open" (strictly muted, plays when in view, unlocks scroll 4s after tap) */}
        <SectionOneIntro
          canScroll={canScroll}
          onOpen={() => setHasStartedIntro(true)}
          onFinish={handleVideoOneFinish}
        />

        {/* 1b. Groom & Bride Details Boxes */}
        <SectionCoupleBoxes />

        {/* 3. Wedding Countdown with Scratch Card & Blast Animation */}
        <SectionWeddingCountdown />

        {/* 4. Event Video 4v */}
        {weddingData.events[0] && (
          <WeddingEventVideoSection
            key={weddingData.events[0].id}
            id={weddingData.events[0].id}
            videoSrc={weddingData.events[0].videoSrc}
            title={weddingData.events[0].title}
            date={weddingData.events[0].date}
            time={weddingData.events[0].time}
            venueName={weddingData.events[0].venueName}
            venueAddress={weddingData.events[0].venueAddress}
            mapUrl={weddingData.events[0].mapUrl}
            note={weddingData.events[0].note}
            badgeColor={weddingData.events[0].badgeColor}
          />
        )}

        {/* 4b. Venues Section (after 4v) */}
        <SectionVenues />

        {/* 5. Event Video 5v with interactive Guest RSVP Form (6-vid and 7-vid ignored) */}
        {weddingData.events[1] && (
          <WeddingEventVideoSection
            key={weddingData.events[1].id}
            id={weddingData.events[1].id}
            videoSrc={weddingData.events[1].videoSrc}
            title={weddingData.events[1].title}
            date={weddingData.events[1].date}
            time={weddingData.events[1].time}
            venueName={weddingData.events[1].venueName}
            venueAddress={weddingData.events[1].venueAddress}
            mapUrl={weddingData.events[1].mapUrl}
            note={weddingData.events[1].note}
            badgeColor={weddingData.events[1].badgeColor}
          >
            <GuestRSVPForm />
          </WeddingEventVideoSection>
        )}
      </main>

      <footer className="w-full bg-[#F9F7DE] border-t border-[#C89B3C]/40 py-8 px-4 text-center select-none">
        <div className="max-w-md mx-auto flex flex-col items-center gap-2">
          <p className="font-script text-2xl sm:text-3xl text-[#8B1E2B]">
            Sree Madhav &amp; Sai Manvitha
          </p>
          <p className="font-serif text-xs text-[#5A3E28] tracking-wide">
            With love &amp; gratitude, thank you for blessing our new beginning.
          </p>
          <div className="flex items-center justify-center gap-2 my-1">
            <span className="h-[1px] w-10 bg-[#C89B3C]/60" />
            <span className="text-[#C89B3C] text-[10px]">✦</span>
            <span className="h-[1px] w-10 bg-[#C89B3C]/60" />
          </div>
          <p className="font-body text-[11px] uppercase tracking-[0.2em] text-[#8B6518] font-medium">
            Created by @prashantarts
          </p>
        </div>
      </footer>
    </div>
  );
}
