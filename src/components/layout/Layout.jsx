import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { AnimatedBackground } from "../visuals/AnimatedBackground";

export function Layout({ children, navProps }) {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <div className="sticky top-0 z-50">
        <Navbar {...navProps} />
      </div>
      <main className="relative z-10 pb-8 pt-6">
        <div className="container">{children}</div>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
