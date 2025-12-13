import Navbar from "./components/Navbar";
import DemoWindow from "./components/DemoWindow";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0b0e0e]">
      <Navbar />

      <main className="px-6 pt-28">
        <div className="mx-auto max-w-6xl">
          <div className="mt-20">
            <DemoWindow />
          </div>
        </div>
      </main>
    </div>
  );
}
