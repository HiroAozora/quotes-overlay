import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useOverlay } from "../context/OverlayContext";
import CardComponent from "./CardComponent";

export default function OverlayView() {
  const { data } = useOverlay();
  const { queue, settings, active } = data;

  // index points to the first quote of the pair
  const [currentIndex, setCurrentIndex] = useState(0);
  // isVisible controls the mounting/unmounting of the cards for the delay effect
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Ensure we don't do anything if the loop is inactive or the queue is empty
    if (!active || queue.length === 0) {
      setIsVisible(false); // Make sure cards are hidden when loop is stopped
      return;
    }

    // Set the first pair to be visible immediately when activated
    setIsVisible(true);

    const loopInterval = setInterval(() => {
      // 1. Hide the current cards
      setIsVisible(false);

      // 2. Wait for the exit animation + delay, then update the index and show the next pair
      const timer = setTimeout(() => {
        setCurrentIndex((prevIndex) => {
          const nextIndex = prevIndex + 2;
          // If the next pair goes beyond the queue, loop back to the start
          return nextIndex >= queue.length ? 0 : nextIndex;
        });
        // 3. Show the new cards
        setIsVisible(true);
      }, settings.delay + 500); // Add 500ms for the exit animation to complete

      return () => clearTimeout(timer);
    }, settings.duration + settings.delay + 500); // Total cycle time for one pair

    // Cleanup function to clear the interval when the component unmounts or deps change
    return () => {
      clearInterval(loopInterval);
    };
  }, [active, queue, settings]);

  const leftQuote = queue[currentIndex];
  const rightQuote = queue[currentIndex + 1]; // This can be undefined, and that's okay

  return (
    <div className="w-[1920px] h-[1080px] relative overflow-hidden bg-transparent">
      <div className="absolute top-[800px] left-0 w-full flex justify-between px-16">
        <AnimatePresence>
          {isVisible && (
            <>
              {leftQuote && (
                <CardComponent
                  key={`card-${currentIndex}`}
                  side="left"
                  quote={leftQuote}
                />
              )}
              {rightQuote && (
                <CardComponent
                  key={`card-${currentIndex + 1}`}
                  side="right"
                  quote={rightQuote}
                />
              )}
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
