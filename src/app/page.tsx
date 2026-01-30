import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { Problems } from "@/components/sections/problems";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Timeline } from "@/components/sections/timeline";
import { Objects } from "@/components/sections/objects";
import { Join } from "@/components/sections/join";

export default function Page() {
  return (
    <div className="space-y-16 pt-10">
      <Hero />
      <Stats />
      <Problems />
      <HowItWorks />
      <Timeline />
      <Objects />
      <Join />
    </div>
  );
}
