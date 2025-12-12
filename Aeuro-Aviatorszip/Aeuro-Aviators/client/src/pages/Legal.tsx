import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Legal() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30 pt-20">
      <Navbar />
      <main className="container mx-auto px-6 py-12 text-slate-300">
        <h1 className="text-4xl font-bold text-white mb-8">Legal & Policies</h1>
        
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-4">Privacy Policy</h2>
          <p className="mb-4">At Aeuro Aviators, we respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website.</p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-4">Terms & Conditions</h2>
          <p className="mb-4">By accessing this website we assume you accept these terms and conditions. Do not continue to use Aeuro Aviators if you do not agree to take all of the terms and conditions stated on this page.</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
