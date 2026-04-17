import Header from "./components/Header";
import EventInfo from "./components/EventInfo";
import Actions from "./components/Actions";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f1e7] flex items-center justify-center p-4">
      <div className="max-w-3xl w-full bg-white/70 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-[#e6d3b3]">
        <Header />
        <EventInfo />
        <Actions />
        <Footer />
      </div>
    </main>
  );
}