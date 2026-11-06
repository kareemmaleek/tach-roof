"use client";

import { useCallback, useState } from "react";
import HomeLanding from "@/components/HomeLanding";
import Loading from "@/components/Loading";

export default function Home() {
  const [isLandingMounted, setIsLandingMounted] = useState(false);
  const [isLoaderMounted, setIsLoaderMounted] = useState(true);

  const revealLanding = useCallback(() => setIsLandingMounted(true), []);
  const hideLoader = useCallback(() => setIsLoaderMounted(false), []);

  return (
    <div className="w-full flex flex-col">
      {isLandingMounted && <HomeLanding />}

      {isLoaderMounted && (
        <Loading onReveal={revealLanding} onHidden={hideLoader} />
      )}
    </div>
  );
}
