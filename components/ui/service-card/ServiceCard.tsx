import { ServiceCardProps } from "@/intefaces";
import { useMemo } from "react";
import * as Ionicons from "react-icons/io5";

export const ServiceCard = ({ data }: ServiceCardProps) => {
  const {
    title,
    subtitle,
    description,
    linkText,
    linkHref,
    iconConfig,
    number,
  } = data;
  const PrimaryIcon = useMemo(() => {
    // Usamos la aserción de tipo para acceder a la propiedad de forma segura.
    const Icon = Ionicons[iconConfig.primaryIcon as keyof typeof Ionicons];
    return Icon || null;
  }, [iconConfig.primaryIcon]);

  const SecondaryIcon = useMemo(() => {
    const Icon = Ionicons[iconConfig.secondaryIcon as keyof typeof Ionicons];
    return Icon || null;
  }, [iconConfig.secondaryIcon]);
  return (
    <div className="max-w-md mx-auto bg-green-100 rounded-xl shadow-lg overflow-hidden transform transition duration-500 hover:scale-105">
      <div className="p-8 flex flex-col justify-between h-full">
        <div className="flex items-center space-x-4">
          {/* Contenedor del Icono */}
          <div className="shrink-0 relative p-2 bg-indigo-100 rounded-full">
            {/* Icono Primario (Empleo) */}
            {PrimaryIcon && (
              <PrimaryIcon
                className={`h-8 w-8 ${iconConfig.primaryColor}`}
                aria-label="Icono Principal"
              />
            )}

            {/* Icono Secundario (Educación) superpuesto */}
            {SecondaryIcon && (
              <SecondaryIcon
                className={`h-4 w-4 ${iconConfig.secondaryColor} absolute bottom-0 right-0 transform translate-x-1 translate-y-1 bg-white rounded-full p-0.5 border border-white`}
                aria-label="Icono Secundario"
              />
            )}
          </div>

          <div>
            <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
              {title}
            </div>
            <p className="mt-1 text-xl text-gray-900 font-extrabold">
              {subtitle}
            </p>
          </div>
        </div>

        <p className="mt-4 text-gray-500 text-base">{description}</p>

        <div className="flex items-center justify-between">
          <a
            href={linkHref}
            className="block mt-6 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition duration-150 ease-in-out"
          >
            {linkText} &rarr;
          </a>
          <h2 className="text-4xl text-[#d2882a] text-shadow-blue-400 font-medium">
            {number}
          </h2>
        </div>
      </div>
    </div>
  );
};
