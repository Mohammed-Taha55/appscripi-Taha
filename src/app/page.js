import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <div className="pageWrapper">
      <Header />
      <main className="mainContent">
        <Hero />
      </main>
      <Footer />
    </div>
  );
}
