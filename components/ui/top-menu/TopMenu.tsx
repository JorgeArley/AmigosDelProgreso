"use client";

import Link from "next/link";
import { IoSearchOutline, IoCartOutline } from "react-icons/io5";

import { useUIStore } from "@/store";
import Image from "next/image";

export const TopMenu = () => {
  const openSideMenu = useUIStore((state) => state.openSideMenu);
  const navItems = [
    { name: "Servicios", href: "/misions" },
    { name: "Nosotros", href: "/about" },
    { name: "Noticias", href: "/news" },
    { name: "Concursos", href: "/contests" },
    { name: "Educación", href: "/education" },
  ];

  return (
    <nav className="flex px-5 justify-between items-center w-full">
      {/* Logo */}
      <div>
        <Link href="/">
          <Image
            src="https://res.cloudinary.com/ddwclfjby/image/upload/v1762890179/icon-without-background_ebrcdn.png"
            width={60}
            height={60}
            alt="Picture of the author"
          />
        </Link>
      </div>

      {/* Center Menu */}
      <div className="hidden sm:block">
        {navItems.map((item) => (
          <Link
            key={item.name}
            className="m-2 p-2 rounded-md transition-all hover:bg-yellow-100 hover:text-gray-700"
            href={item.href}
          >
            {item.name}
          </Link>
        ))}
      </div>

      {/* Search, Cart, Menu */}
      <div className="flex items-center">
        <button
          onClick={openSideMenu}
          className="m-2 p-2 rounded-md transition-all hover:bg-gray-100"
        >
          Menú
        </button>
      </div>
    </nav>
  );
};
