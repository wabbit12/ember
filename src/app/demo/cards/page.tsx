import HoverRevealCards, { type CardItem } from "@/components/ui/cards";

const demoItems: CardItem[] = [
  {
    id: 1,
    title: "Echoes",
    subtitle: "Grand Canyon",
    imageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Highest Mountain",
    subtitle: "Yosemite",
    imageUrl:
      "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Deep Desert",
    subtitle: "Sahara",
    imageUrl:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "Breath-taking",
    subtitle: "Landscape",
    imageUrl:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
  },
];

export default function HoverRevealCardsDemo() {
  return (
    <div className="bg-background flex min-h-screen w-full items-center justify-center p-4">
      <HoverRevealCards items={demoItems} />
    </div>
  );
}
