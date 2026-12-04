import { useTheme } from "@/context/ThemeContext";

export default function Letterhead() {
  const { isDarkMode } = useTheme();

  // Neobrutalist header: hard border, solid background, box shadow
  const headerClass = isDarkMode
    ? "bg-neo-card-dark border-4 border-black shadow-neo"
    : "bg-neo-card border-4 border-black shadow-neo";

  const nameClass = isDarkMode
    ? "text-neo-fg-dark"
    : "text-neo-fg";

  return (
    <header className={`${headerClass} p-6 mb-8 text-center`}>
      <h1 className={`text-4xl md:text-6xl font-syne font-extrabold uppercase ${nameClass}`}>
        Karan Nehra
      </h1>
      <p className={`mt-2 text-sm md:text-base font-mono ${nameClass}`}>
        Engineer • Coder • Problem Solver
      </p>
    </header>
  );
}
