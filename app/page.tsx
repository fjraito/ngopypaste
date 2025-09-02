import Navbar from "@/components/Navbar";       // kalau masih mau pakai header di atas, opsional
import Hero from "@/components/Hero";
import Partners from "@/components/sections/Partners";
import Ebook from "@/components/sections/Ebook";
import PrivateClass from "@/components/sections/PrivateClass";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import PainPoints from "@/components/PainPoints";
import About from "@/components/About"
import CTA from "@/components/CTA";

export default function Page() {
  return (
    <main
      className="min-h-screen"
      style={{ background: "var(--background)", color: "var(--foreground)" }}
    >
      {/* <Navbar />  // kalau mau header biasa juga */}
      <Hero />
      <Partners />
      <PainPoints />
      <About />
      <Ebook />
      <PrivateClass />
      <CTA />
      <FAQ />
      <Footer />
      <BottomNav /> {/* float di bawah, muncul saat scroll */}
    </main>
  );
}
