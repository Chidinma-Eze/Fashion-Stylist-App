'use client';

import { useState } from 'react';
import algoliasearch from 'algoliasearch/lite';
import { InstantSearchNext } from 'react-instantsearch-nextjs';
import { SearchBox, Hits, Highlight } from 'react-instantsearch';

import CompleteTheLook from '@/components/CompleteTheLook';

const searchClient = algoliasearch(
  process.env.NEXT_PUBLIC_ALGOLIA_APP_ID,
  process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_API_KEY
);

// 👇 Hit component (clickable)
function Hit({ hit, onSelect }) {
  return (
    <div
      onClick={() => onSelect(hit)}
      className="cursor-pointer border p-4 rounded hover:shadow-lg transition"
    >
      <img
        src={hit.image}
        alt={hit.name}
        className="w-full h-48 object-contain"
      />
      <h2 className="font-bold mt-2">
        <Highlight attribute="name" hit={hit} />
      </h2>
      <p className="text-gray-600">₦{hit.price}</p>
    </div>
  );
}

export default function Page() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <main className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Virtual Fashion Store 👗
      </h1>

      <InstantSearchNext
        searchClient={searchClient}
        indexName={process.env.NEXT_PUBLIC_ALGOLIA_INDEX_NAME}
      >
        <SearchBox
          placeholder="Search outfits..."
          className="mb-8"
        />

        <Hits
          hitComponent={(props) => (
            <Hit {...props} onSelect={setSelectedItem} />
          )}
          classNames={{
            list: 'grid grid-cols-1 md:grid-cols-3 gap-6',
          }}
        />
      </InstantSearchNext>

      {/* 👇 THIS IS WHERE CompleteTheLook GOES */}
      <CompleteTheLook item={selectedItem} />
    </main>
  );
}
