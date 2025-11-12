import { ServiceCard } from "@/components";
import cardsData from "@/config/missions-cards-data.json";

export default function MissionsPage() {
  return (
    <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-3">
      {cardsData.map((card, index) => (
        <ServiceCard key={index} data={card} />
      ))}
    </div>
  );
}
