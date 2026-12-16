import { PageHeader } from "@/components/home/PageHeader";
import { QrScanner } from "@/components/scan/QrScanner";

export default function ScanPage() {
  return (
    <>
      <PageHeader />
      <main className="mx-auto flex w-full max-w-md flex-col gap-6 px-4 py-10">
        <div className="flex flex-col gap-2">
          <span className="text-xs tracking-[0.2em] text-[#737373] dark:text-[#A1A1A1]">CINEMA ENTRANCE</span>
          <h1 className="text-3xl font-bold tracking-tight">Scan. Check. Enjoy.</h1>
          <p className="text-sm text-[#737373] dark:text-[#A1A1A1]">Scan a guest&apos;s ticket to view their booking. Staff PIN is required to check in.</p>
        </div>
        <QrScanner />
      </main>
    </>
  );
}
