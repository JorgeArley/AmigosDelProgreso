import { ServiceCard } from "@/components";
import cardsData from "@/config/missions-cards-data.json";

export default function MissionsPage() {
  return (
    <div>
      <div className="mt-3 mb-7 text-center">
        <p className="text-3xl font-bold text-[#206537]">
          Los 13 Servicios y/o beneficios para Usted y su familia
        </p>
      </div>
      <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-3">
        {cardsData.map((card, index) => (
          <ServiceCard key={index} data={card} />
        ))}
      </div>
    </div>
  );
}
