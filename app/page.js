
import styles from "./page.module.css";
import React from "react";
import dynamic from "next/dynamic";
import Earth from "./components/earth";
import EarthWrapper from "@/app/components/EarthWrapper";


// const Earth = dynamic(() => import("@/app/components/earth"), {
//   ssr: false,
//   loading: () => <img src="/assets/placeholder.png"></img>,
// });

export default function Home() {
  return (
    <main className={styles.main}>
      {/* <Earth /> */}
      <EarthWrapper />
    </main>
  );
}
