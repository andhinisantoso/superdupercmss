export function WelcomeBanner({ userName, dateString }: { userName: string, dateString: string }) {
  return (
    <section className="relative overflow-hidden rounded-card bg-gradient-to-br from-[#133242] via-[#0C686D] to-primary p-7 text-white shadow-card mb-6">
      <div className="relative z-10">
        <div className="text-[10px] font-extrabold uppercase tracking-widest opacity-80">{dateString}</div>
        <h2 className="mt-2 text-2xl font-bold tracking-tight">Good morning, {userName} ✨</h2>
        <p className="mt-2 max-w-xl text-xs leading-relaxed text-teal-50">
          Here’s what’s happening at Setiabudi branch today. A quick look at classes, student retention, and follow-ups needing your attention.
        </p>
        <div className="mt-4 text-[11px] text-teal-100">● Setiabudi branch at a glance · Last updated just now</div>
      </div>
      {/* Decorative circles */}
      <div className="absolute -top-40 right-24 h-64 w-64 rounded-full bg-white/10 pointer-events-none" />
      <div className="absolute -bottom-28 -right-8 h-48 w-48 rounded-full bg-white/10 pointer-events-none" />
    </section>
  );
}