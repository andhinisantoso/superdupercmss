"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

type LoginPhase = "ready" | "opening" | "error";

export default function Home() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<LoginPhase>("ready");

  const startLogin = () => {
    const video = videoRef.current;
    setPhase("opening");

    if (!video) {
      setPhase("error");
      return;
    }

    void video.play().catch((error: unknown) => {
      console.error("Could not play the opening video", error);
      setPhase("error");
    });
  };

  const continueToDashboard = () => {
    router.replace("/dashboard");
  };

  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden bg-[#102b38] px-5 py-10 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgb(12_140_142/0.4),transparent_44%),radial-gradient(ellipse_at_90%_90%,rgb(19_50_66/0.9),transparent_50%)]"
      />

      {phase === "ready" ? (
        <section className="relative z-10 flex w-full max-w-md flex-col items-center rounded-[32px] border border-white/15 bg-white/[0.08] px-8 py-12 text-center shadow-[0_30px_100px_rgb(0_0_0/0.28)] backdrop-blur-xl sm:px-12">
          <div className="mb-6 grid size-16 place-items-center rounded-[22px] bg-[linear-gradient(135deg,#0C8C8E,#133242)] text-3xl font-black shadow-[0_12px_30px_rgb(12_140_142/0.3)]">
            K
          </div>
          <p className="m-0 text-xs font-extrabold uppercase tracking-[0.24em] text-cyan-100/80">
            Education Super CMS
          </p>
          <h1 className="mb-0 mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Welcome to Kodecoon
          </h1>
          <p className="mb-8 mt-3 max-w-xs text-sm leading-6 text-slate-300">
            Your branch workspace is ready.
          </p>
          <button
            type="button"
            onClick={startLogin}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-primary px-6 text-sm font-extrabold text-white shadow-[0_12px_28px_rgb(12_140_142/0.3)] transition hover:bg-[#0a7c7e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
          >
            Login
          </button>
        </section>
      ) : null}

      <video
        ref={videoRef}
        src="/Opening.mp4"
        preload="none"
        playsInline
        aria-label="Kodecoon opening video"
        hidden={phase !== "opening"}
        onEnded={continueToDashboard}
        onError={() => {
          if (phase === "opening") {
            setPhase("error");
          }
        }}
        className="absolute inset-0 z-10 h-full w-full bg-black object-contain"
      />

      {phase === "opening" ? (
        <p className="pointer-events-none absolute bottom-8 z-20 rounded-full bg-black/45 px-5 py-2 text-sm font-semibold text-white/90 backdrop-blur">
          Preparing your workspace…
        </p>
      ) : null}

      {phase === "error" ? (
        <section
          role="alert"
          className="relative z-20 flex w-full max-w-md flex-col items-center rounded-[32px] border border-white/15 bg-[#102b38]/95 px-8 py-10 text-center shadow-card"
        >
          <h1 className="m-0 text-xl font-black">Opening video unavailable</h1>
          <p className="mb-6 mt-2 text-sm leading-6 text-slate-300">
            You can still continue to your dashboard.
          </p>
          <button
            type="button"
            onClick={continueToDashboard}
            className="min-h-12 w-full rounded-2xl bg-primary px-6 text-sm font-extrabold text-white transition hover:bg-[#0a7c7e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
          >
            Continue to Dashboard
          </button>
        </section>
      ) : null}
    </main>
  );
}
