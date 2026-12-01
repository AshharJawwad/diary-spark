import { CardContainer } from "@/components/CardContainer";
import Hero from "@/components/Hero";
import DynamicSearch from "@/components/ui/DynamicSearch";

export const metadata = {
  title: "DiarySpark - Home",
  description: "A platform for gaining knowledge and helping others.",
};

export default function Home() {
  return (
    <div className="items-center w-full">
      <Hero />

      <DynamicSearch />
      {/* Card Container for Blogs, Trivias, & Quests */}
      <CardContainer />

    </div>
  );
}
