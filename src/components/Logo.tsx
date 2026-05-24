import logo from "@/assets/logo.png";

export function Logo({ className = "h-9 w-9", glow = false }: { className?: string; glow?: boolean }) {
  return (
    <div className={`relative ${className}`}>
      {glow && (
        <div className="absolute inset-0 -z-10 rounded-full bg-primary/40 blur-xl animate-pulse-slow" />
      )}
      <img src={logo} alt="WorlData Quantum" className="h-full w-full object-contain" />
    </div>
  );
}
