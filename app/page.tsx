"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowRight, Building2, GraduationCap, UsersRound } from "lucide-react";

type LoginPhase = "ready" | "opening" | "error";
type UserRole = "admin" | "teacher" | "parent";

const roles: {
  id: UserRole;
  title: string;
  description: string;
  icon: typeof Building2;
}[] = [
  {
    id: "admin",
    title: "Admin / Cabang",
    description: "Kelola dashboard dan operasional cabang.",
    icon: Building2,
  },
  {
    id: "teacher",
    title: "Teacher",
    description: "Lihat jadwal kelas dan aktivitas mengajar.",
    icon: GraduationCap,
  },
  {
    id: "parent",
    title: "Parents",
    description: "Pantau jadwal dan perkembangan anak.",
    icon: UsersRound,
  },
];

export default function Home() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<LoginPhase>("ready");
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const startLogin = (role: UserRole) => {
    const video = videoRef.current;
    setSelectedRole(role);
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

  const continueToRole = () => {
    if (!selectedRole) {
      return;
    }

    if (selectedRole === "admin") {
      router.replace("/dashboard");
      return;
    }

    const prototypePath =
      selectedRole === "teacher"
        ? "/prototypes/kodecoon_teacher_app.html"
        : "/prototypes/kodecoon_parent_web_app.html";
    window.location.assign(prototypePath);
  };

  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden bg-[#102b38] px-5 py-10 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgb(12_140_142/0.4),transparent_44%),radial-gradient(ellipse_at_90%_90%,rgb(19_50_66/0.9),transparent_50%)]"
      />

      {phase === "ready" ? (
        <section className="relative z-10 w-full max-w-5xl rounded-[32px] border border-white/15 bg-white/[0.08] px-6 py-9 text-center shadow-[0_30px_100px_rgb(0_0_0/0.28)] backdrop-blur-xl sm:px-10 sm:py-12">
          <div className="mx-auto mb-6 grid size-16 place-items-center rounded-[22px] bg-[linear-gradient(135deg,#0C8C8E,#133242)] text-3xl font-black shadow-[0_12px_30px_rgb(12_140_142/0.3)]">
            K
          </div>
          <p className="m-0 text-xs font-extrabold uppercase tracking-[0.24em] text-cyan-100/80">
            Education Super CMS
          </p>
          <h1 className="mb-0 mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Pilih peran untuk masuk
          </h1>
          <p className="mx-auto mb-8 mt-3 max-w-lg text-sm leading-6 text-slate-300">
            Pilih role Anda terlebih dahulu. Video pembuka akan diputar sebelum
            masuk ke halaman masing-masing.
          </p>

          <div className="grid gap-4 text-left md:grid-cols-3">
            {roles.map(({ id, title, description, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => startLogin(id)}
                className="group flex min-h-44 flex-col rounded-2xl border border-white/15 bg-white/[0.06] p-5 text-left transition hover:-translate-y-1 hover:border-cyan-200/60 hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
              >
                <span className="mb-5 grid size-11 place-items-center rounded-xl bg-cyan-100/10 text-cyan-100">
                  <Icon aria-hidden="true" size={22} />
                </span>
                <span className="flex w-full items-center justify-between gap-3 text-lg font-extrabold text-white">
                  {title}
                  <ArrowRight
                    aria-hidden="true"
                    size={18}
                    className="shrink-0 text-cyan-100 transition-transform group-hover:translate-x-1"
                  />
                </span>
                <span className="mt-2 text-sm leading-6 text-slate-300">
                  {description}
                </span>
                <span className="mt-5 text-xs font-extrabold uppercase tracking-wider text-cyan-100">
                  Login sebagai {title}
                </span>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      <video
        ref={videoRef}
        src="/Opening.mp4"
        preload="none"
        playsInline
        aria-label="Kodecoon opening video"
        hidden={phase !== "opening"}
        onEnded={continueToRole}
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
            You can still continue to{" "}
            {roles.find((role) => role.id === selectedRole)?.title ?? "your page"}.
          </p>
          <button
            type="button"
            onClick={continueToRole}
            className="min-h-12 w-full rounded-2xl bg-primary px-6 text-sm font-extrabold text-white transition hover:bg-[#0a7c7e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
          >
            Continue
          </button>
        </section>
      ) : null}
    </main>
  );
}
