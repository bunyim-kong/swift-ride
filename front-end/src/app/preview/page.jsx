import Navbar from "../../components/Navber";
import Footer from "../../components/Footer";

export default function PreviewPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-[60vh] p-8">Page content</main>
      <Footer />
    </>
  );
}