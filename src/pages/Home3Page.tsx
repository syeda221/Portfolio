import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/index-3/Section1";
import Section4 from "@/shared/sections/index-3/Section4";
import Section5 from "@/shared/sections/index-3/Section5";
import Section6 from "@/shared/sections/index-3/Section6";
import Section8 from "@/shared/sections/index-3/Section8";
import Section12 from "@/shared/sections/index-3/Section12";

export default function Home3Page() {
  return (
    <>
      <PageMeta
        title="Qunoot Zehra | Full-Stack Laravel Developer for Custom ERP & Business Software"
        description="Freelance full-stack developer building secure custom ERP, inventory, accounting and HR systems with Laravel, MySQL and Flutter. Available for freelance and remote work."
      />
      <Section1 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section8 />
      <Section12 />
    </>
  );
}
