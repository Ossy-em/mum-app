import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

export default function Page() {
  return (
    <div className="mx-0 px-7 pt-1 w-full bg-[rgb(238,231,210)]">
      <Navbar />
      <Hero />
    </div>
  );
}