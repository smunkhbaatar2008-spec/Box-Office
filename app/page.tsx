import { PageFooter } from "@/components/home/PageFooter";
import { PageHeader } from "@/components/home/PageHeader";
import { PageMain } from "@/components/home/PageMain";

type HomePageProps = {
  searchParams: Promise<{ q?: string; hall?: string }>;
};

const HomePage = async ({ searchParams }: HomePageProps) => {
  const { q, hall } = await searchParams;

  return (
    <main className="flex max-w-full flex-col gap-6 sm:gap-8">
      <PageHeader />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-8 sm:gap-8">
        <PageMain q={q} hall={hall} />
        <PageFooter />
      </div>
    </main>
  );
};

export default HomePage;
