"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import eventsData from "../data/events.json";

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: "workshop" | "talk" | "flagship" | "networking";
  attendees?: number;
  highlight?: boolean;
  imagePath?: string;
  registrationLink?: string;
}

// Fallback images for each category if no imagePath is provided
const categoryImages = {
  workshop: "/images/events/workshop-default.jpg",
  talk: "/images/events/talk-default.jpg",
  flagship: "/images/events/flagship-default.jpg",
  networking: "/images/events/networking-default.jpg",
};

const CLONE_COUNT = 3;
const GAP_PX = 24;

export default function EventsPage() {
  const [filter] = useState<string>("all");

  const events = eventsData.events as Event[];

  const filteredEvents =
    filter === "all"
      ? events
      : events.filter((event) => event.category === filter);

  const total = filteredEvents.length;
  const cloneCount = Math.min(CLONE_COUNT, total);
  const canLoop = total > 1;

  const [trackIndex, setTrackIndex] = useState(canLoop ? cloneCount : 0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
  const [cardWidth, setCardWidth] = useState(0);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const clonedEvents = canLoop
    ? [
        ...filteredEvents.slice(-cloneCount),
        ...filteredEvents,
        ...filteredEvents.slice(0, cloneCount),
      ]
    : filteredEvents;

  const measure = useCallback(() => {
    const vw = window.innerWidth;
    const count = vw >= 1024 ? 3 : vw >= 768 ? 2 : 1;
    setVisibleCount(count);
    if (viewportRef.current) {
      const width = viewportRef.current.clientWidth;
      setCardWidth((width - GAP_PX * (count - 1)) / count);
    }
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const slideStep = useCallback(
    (delta: number) => {
      if (!canLoop || isAnimating) return;
      setIsAnimating(true);
      setTrackIndex((prev) => prev + delta);
    },
    [canLoop, isAnimating]
  );

  const jumpToEvent = useCallback(
    (logicalIdx: number) => {
      if (!canLoop || isAnimating) return;
      setIsAnimating(true);
      setTrackIndex(cloneCount + logicalIdx);
    },
    [canLoop, isAnimating, cloneCount]
  );

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current || e.propertyName !== "transform") return;
    setIsAnimating(false);
    if (trackIndex >= cloneCount + total) {
      setTrackIndex((prev) => prev - total);
    } else if (trackIndex < cloneCount) {
      setTrackIndex((prev) => prev + total);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") slideStep(1);
      if (e.key === "ArrowLeft") slideStep(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [slideStep]);

  const logicalIndex = canLoop
    ? (((trackIndex - cloneCount) % total) + total) % total
    : 0;

  const translateX = cardWidth > 0 ? trackIndex * (cardWidth + GAP_PX) : 0;

  const resolveImageSrc = (event: Event) => {
    const raw = event.imagePath || categoryImages[event.category];
    if (raw.startsWith("http") || raw.startsWith("/")) return raw;
    return `/${raw}`;
  };

  return (
    <div className="min-h-screen bg-[#f5f1eb]">
      <Navbar />

      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0d6d6e] opacity-[0.07] rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-[#2E3538] opacity-[0.05] rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#D6C3A9] opacity-[0.04] rounded-full blur-2xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full mb-6 border border-[#0d6d6e]/20">
              <Sparkles className="w-4 h-4 text-[#0d6d6e]" />
              <span className="text-sm font-medium text-gray-700">
                Upcoming Events & Workshops
              </span>
            </div>
            
            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-light text-[#2E3538] mb-6 leading-tight">
              Let's Learn,
              <br />
              <span className="text-[#0d6d6e]">Grow & Connect</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl">
              Workshops, talks, and experiences designed to empower the next
              generation of women leaders in tech.
            </p>

            {/* Removed event filter tags */}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-6">
          {filteredEvents.length === 0 ? (
            <div className="text-center py-32">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-2xl text-gray-500 font-light">
                No events match this filter
              </p>
            </div>
          ) : (
            <div className="relative">
              <div
                ref={viewportRef}
                className="overflow-hidden py-4 -my-4 px-1 -mx-1"
              >
                <div
                  ref={trackRef}
                  onTransitionEnd={handleTransitionEnd}
                  className="flex items-stretch will-change-transform"
                  style={{
                    gap: `${GAP_PX}px`,
                    transform: `translate3d(-${translateX}px, 0, 0)`,
                    transition: isAnimating
                      ? "transform 650ms cubic-bezier(0.25, 0.8, 0.25, 1)"
                      : "none",
                  }}
                >
                  {clonedEvents.map((event, idx) => {
                    const imageSrc = resolveImageSrc(event);
                    return (
                      <div
                        key={`${event.id}-${idx}`}
                        className="group relative flex-shrink-0"
                        style={{
                          width:
                            cardWidth > 0
                              ? `${cardWidth}px`
                              : `calc((100% - ${GAP_PX * (visibleCount - 1)}px) / ${visibleCount})`,
                        }}
                      >
                        <div className="relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
                          <div className="relative h-48 overflow-hidden flex-shrink-0">
                            <img
                              src={imageSrc}
                              alt={event.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                            <div className="absolute top-4 left-4">
                              <span className="text-white text-xs font-bold uppercase tracking-wider select-none drop-shadow-lg">
                                {event.category}
                              </span>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-6">
                              <h3 className="font-serif text-2xl font-bold text-white leading-tight line-clamp-2">
                                {event.title}
                              </h3>
                            </div>
                          </div>
                          <div className="p-6 flex flex-col grow">
                            <p className="text-gray-700 text-sm leading-relaxed mb-6 line-clamp-3">
                              {event.description}
                            </p>
                            <div className="flex-1" />
                            <a
                              href={`/events/${event.id}`}
                              className="w-full bg-[#2E3538] text-white hover:bg-[#0d6d6e] py-3.5 px-6 font-semibold flex items-center justify-center group mt-auto transition-colors duration-300 rounded-xl cursor-pointer"
                            >
                              <span className="relative inline-flex items-center">
                                Explore
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {canLoop && (
                <>
                  <button
                    type="button"
                    onClick={() => slideStep(-1)}
                    aria-label="Previous event"
                    className="hidden sm:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white shadow-lg border border-gray-200/80 text-[#2E3538] hover:bg-[#0d6d6e] hover:text-white hover:border-[#0d6d6e] items-center justify-center transition-colors duration-200 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => slideStep(1)}
                    aria-label="Next event"
                    className="hidden sm:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white shadow-lg border border-gray-200/80 text-[#2E3538] hover:bg-[#0d6d6e] hover:text-white hover:border-[#0d6d6e] items-center justify-center transition-colors duration-200 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  <div className="mt-8 flex items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => slideStep(-1)}
                      aria-label="Previous event"
                      className="sm:hidden w-9 h-9 rounded-full bg-white shadow border border-gray-200 text-[#2E3538] flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <div className="flex items-center gap-2">
                      {filteredEvents.map((event, idx) => (
                        <button
                          key={event.id}
                          type="button"
                          onClick={() => jumpToEvent(idx)}
                          aria-label={`Go to slide ${idx + 1}: ${event.title}`}
                          className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === logicalIndex
                              ? "w-7 bg-[#0d6d6e]"
                              : "w-2.5 bg-[#2E3538]/25 hover:bg-[#0d6d6e]/60"
                          }`}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => slideStep(1)}
                      aria-label="Next event"
                      className="sm:hidden w-9 h-9 rounded-full bg-white shadow border border-gray-200 text-[#2E3538] flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="py-32 bg-gradient-to-br from-[#2E3538] via-[#1E2528] to-[#2E3538] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0d6d6e] opacity-20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D6C3A9] opacity-10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8 border border-white/20">
              <Sparkles className="w-4 h-4 text-[#D6C3A9]" />
              <span className="text-sm font-medium text-white/90">
                Join Our Community
              </span>
            </div>

            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-white mb-8 leading-tight">
              Ready to make
              <br />
              <span className="text-[#D6C3A9]">your mark?</span>
            </h2>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
              Don't just attend events—be part of a movement shaping the future
              of women in technology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="group inline-flex items-center justify-center px-10 py-5 text-white hover:text-[#D6C3A9] rounded-2xl font-bold text-lg transition-colors duration-300"
              >
                <span className="relative inline-flex items-center">
                  Get in Touch
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}