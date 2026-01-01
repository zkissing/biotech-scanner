import { ScannerPage } from "@/components/ScannerPage";
import { Header } from "@/components/Header";

export default function ScannerRoute() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#111418]">
      <Header />
      <ScannerPage />
    </div>
  );
}

