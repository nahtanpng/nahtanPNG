import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { hobbies } from "@/data/hobbies";
import { HobbyCell } from "./HobbyCell";

export function Hobbies() {
  return (
    <Section id="hobbies">
      <SectionHeader eyebrow="off the code" title="When I'm not coding" />
      <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
        {hobbies.map((hobby) => (
          <HobbyCell key={hobby.name} hobby={hobby} />
        ))}
      </div>
    </Section>
  );
}
