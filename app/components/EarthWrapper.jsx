"use client";

import dynamic from "next/dynamic";
import React from "react";

const Earth = dynamic(() => import("@/app/components/earth"), {
  ssr: false,
  loading: () => <img src="/assets/placeholder.png" alt="Loading..." />,
});

export default function EarthWrapper() {
  return <Earth />;
}
