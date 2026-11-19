import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SubHomeNav from "@/components/SubHomeNav";
import PartnerTicker from "@/components/PartnerTicker";
import About from "@/components/About";
import Services from "@/components/Services";
import ProductCatalogSection from "@/components/ProductCatalogSection";
import SpecificationTable from "@/components/SpecificationTable";
import PortfolioSection from "@/components/PortfolioSection";
import NewsSection, { ArticleDisplay } from "@/components/NewsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ScrollToTop from "@/components/ScrollToTop";
import { db } from "@/lib/sheets";

export const dynamic = "force-dynamic";

export default async function Home() {
  let dbArticles: ArticleDisplay[] = [];
  try {
    const res = await db.find<ArticleDisplay>("News", { status: "published" });
    if (res.data && res.data.length > 0) {
      dbArticles = res.data;
    }
  } catch {
    // Falls back automatically inside NewsSection
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        {/* Navigasi Pintas Bagian Tambahan Tepat di Bawah Home */}
        <SubHomeNav />
        <PartnerTicker />
        <About />
        <Services />
        <ProductCatalogSection />
        <SpecificationTable />
        <PortfolioSection />
        <NewsSection articles={dbArticles} />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <ScrollToTop />
    </>
  );
}
