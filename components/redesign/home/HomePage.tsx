import Header from "@/components/redesign/Header";
import HeroSlider from "./HeroSlider";

// Figma: Home · Desktop (39:2). Sections are added top to bottom as they're built.
export default function HomePage() {
  return (
    <div data-theme="light" className="bg-white font-geist text-content antialiased">
      <Header />
      <HeroSlider />
    </div>
  );
}
