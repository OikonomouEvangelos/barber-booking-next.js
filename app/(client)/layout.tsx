import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      {/* Το main περιεχόμενο (π.χ. IndexPage) θα μπαίνει εδώ, κάτω από το Header */}
      <main className="flex-grow">
        {children}
      </main>

      <Footer />
    </div>
  );
}