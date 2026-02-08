"use client";

import { useEffect, useState } from "react";
import { searchClient } from "@/lib/algolia";
import Image from "next/image";

const index = searchClient.initIndex(
  process.env.NEXT_PUBLIC_ALGOLIA_INDEX_NAME
);

export default function CompleteTheLook({ item }) {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    if (!item) return;

    async function fetchMatches() {
      const { hits } = await index.search("", {
        filters: `category:${item.pair_with.join(" OR category:")}`,
        optionalFilters: item.style.map(s => `style:${s}`),
        hitsPerPage: 6,
      });

      setMatches(hits);
    }

    fetchMatches();
  }, [item]);

  if (!item) return null;

  return (
    <section className="mt-12">
      <h2 className="text-xl font-bold mb-4">
        Complete the Look ✨
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {matches.map(match => (
          <div
            key={match.objectID}
            className="border rounded-lg p-3 hover:shadow-md transition"
          >
            <Image
              src={match.image}
              alt={match.name}
              width={200}
              height={250}
              className="rounded object-contain"
            />
            <p className="mt-2 text-sm font-medium">
              {match.name}
            </p>
            <p className="text-xs text-gray-500">
              ₦{match.price}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
