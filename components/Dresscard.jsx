"use client";

import Image from "next/image";

export default function DressCard({ item, onSelect }) {
  return (
    <div
      onClick={() => onSelect(item)}
      className="cursor-pointer rounded-xl border p-3 hover:shadow-lg transition"
    >
      <Image
        src={item.image}
        alt={item.name}
        width={300}
        height={400}
        className="rounded-lg object-contain"
      />

      <h3 className="mt-2 font-semibold text-center">
        {item.name}
      </h3>
    </div>
  );
}
