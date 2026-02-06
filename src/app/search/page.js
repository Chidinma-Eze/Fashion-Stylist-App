'use client'; // This is important for Next.js 13+

import algoliasearch from 'algoliasearch/lite';
import { InstantSearchNext } from 'react-instantsearch-nextjs';
import { SearchBox, Hits, Highlight } from 'react-instantsearch';

// Connect to your Algolia account
const searchClient = algoliasearch(
  process.env.NEXT_PUBLIC_ALGOLIA_APP_ID,
  process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_API_KEY
);

// This is how each "Fashion Item" will look in the list
function Hit({ hit }) {
  return (
    <div className="border p-4 m-2 rounded shadow">
      <img src={hit.image} alt={hit.name} className="w-full h-48 object-cover" />
      <h2 className="font-bold mt-2">
        <Highlight attribute="name" hit={hit} />
      </h2>
      <p className="text-gray-600">${hit.price}</p>
    </div>
  );
}

export default function FashionApp() {
  return (
    <main className="max-w-4xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">Virtual Fashion Search</h1>
      
      <InstantSearchNext 
        searchClient={searchClient} 
        indexName={process.env.NEXT_PUBLIC_ALGOLIA_INDEX_NAME}
        routing
      >
        {/* The Search Bar */}
        <SearchBox placeholder="Search for dresses, shoes..." className="mb-8" />
import { SortBy } from 'react-instantsearch';
<SortBy
  items={[
    { label: 'Featured', value: 'fashion_STYLIST' },
    { label: 'Price: Low to High', value: 'fashion_STYLIST_price_asc' },
  ]}
/>
        
        {/* The Results List */}
        <Hits hitComponent={Hit} className="grid grid-cols-1 md:grid-cols-3 gap-4" />
      </InstantSearchNext>
    </main>
  );
}
// Add 'RefinementList' to your imports at the top
import { InstantSearch, SearchBox, Hits, RefinementList } from 'react-instantsearch';

export default function SearchPage() {
  return (
    <main className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6 text-pink-600">Virtual Fashion Store 👗</h1>
      
      <InstantSearchNext 
        searchClient={searchClient} 
        indexName={process.env.NEXT_PUBLIC_ALGOLIA_INDEX_NAME}
      >
        <div className="flex gap-8">
          {/* SIDEBAR: This is where the filters live */}
          <aside className="w-1/4">
            <h3 className="font-bold mb-2">Category</h3>
            <RefinementList attribute="category" />
            
            <h3 className="font-bold mt-6 mb-2">Color</h3>
            <RefinementList attribute="color" />
          </aside>

          {/* MAIN CONTENT: Search bar and results */}
          <section className="w-3/4">
            <SearchBox className="mb-8" placeholder="Search outfits..." />
            <Hits hitComponent={Hit} classNames={{ list: 'grid grid-cols-3 gap-6' }} />
          </section>
        </div>
      </InstantSearchNext>
    </main>
  );
}

import { useInstantSearch } from 'react-instantsearch';

function EmptyQueryBoundary({ children, fallback }) {
  const { results } = useInstantSearch();

  if (!results.__isEnsured || results.nbHits !== 0) {
    return children;
  }

  return fallback;
}

// Use it like this inside your return:
<EmptyQueryBoundary fallback={<p>No outfits found for that search! 🛍️</p>}>
  <Hits hitComponent={Hit} />
</EmptyQueryBoundary>

function Hit({ hit }) {
  return (
    <div className="group cursor-pointer border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
      {/* Product Image */}
      <div className="relative h-64 w-full bg-gray-100">
        <img 
          src={hit.image || 'https://via.placeholder.com/300'} 
          alt={hit.name} 
          className="w-full h-full object-contain mix-blend-multiply" 
        />
      </div>
      
      {/* Product Details */}
      <div className="p-4">
        <p className="text-xs uppercase text-gray-400 tracking-widest">{hit.brand}</p>
        <h2 className="font-semibold text-gray-800 truncate">{hit.name}</h2>
        <div className="flex justify-between items-center mt-2">
          <span className="text-pink-500 font-bold">${hit.price}</span>
          <button className="bg-black text-white px-3 py-1 rounded text-xs uppercase hover:bg-pink-600">
            View
          </button>
        </div>
      </div>
    </div>
  );
}
     