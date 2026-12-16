import Link from "next/link";
import { ListFilter } from "lucide-react";
import { hallIds } from "@/constants/halls";

type HallsCategoryProps = {
  q?: string;
  hall?: string;
};

export const HallsCategory = ({ q, hall }: HallsCategoryProps) => {
  const buildHref = (value?: string) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (value) params.set("hall", value);
    const query = params.toString();
    return query ? `/?${query}` : "/";
  };

  const itemClass = (active: boolean) =>
    `px-4 py-1.5 rounded-full border text-sm whitespace-nowrap transition-colors ${
      active ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#E5E5E5] dark:bg-[#E5E5E5] dark:text-[#0A0A0A]" : "border-[#E5E5E5] bg-white hover:bg-[#F5F5F5] dark:border-[#333333] dark:bg-white/5 dark:hover:bg-white/10"
    }`;

  return (
    <div className="flex items-center gap-2 overflow-x-auto">
      <ListFilter className="size-5 shrink-0" />
      <Link href={buildHref()} className={itemClass(!hall)}>
        All halls
      </Link>
      {hallIds.map((id) => (
        <Link key={id} href={buildHref(id)} className={itemClass(hall === id)}>
          Hall {id}
        </Link>
      ))}
    </div>
  );
};
