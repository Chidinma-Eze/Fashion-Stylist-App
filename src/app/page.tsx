'use client';

import { algoliasearch } from 'algoliasearch';
import { InstantSearch, SearchBox, Hits, Highlight, RefinementList } from 'react-instantsearch';

// 1. Replace these with your actual keys from the Algolia Dashboard
const searchClient = algoliasearch(
  'QKN7XVBP6X', 
  '94eee9a2a562d3af6af0c0ccf19a608b'
);

export default function Home() {
  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#1a1a1a' }}>👗 AI Virtual Stylist</h1>
        <p style={{ color: '#666' }}>Find the perfect outfit for any occasion</p>
      </header>

      {/* 2. Change 'YOUR_REPLICA_NAME' to your price-sorted index name */}
      <InstantSearch indexName="fashion_STYLIST_price_asc" searchClient={searchClient}>
        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '30px' }}>
          
          {/* Sidebar for Filtering */}
          <aside>
            <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Filter By</h3>
            <div style={{ marginTop: '20px' }}>
              <p><strong>Category</strong></p>
              <RefinementList attribute="category" />
            </div>
            <div style={{ marginTop: '20px' }}>
              <p><strong>Brand</strong></p>
              <RefinementList attribute="brand" />
            </div>
          </aside>

          {/* Main Results Area */}
          <section>
            <SearchBox 
              placeholder="Search for 'Summer dress', 'Leather jacket'..." 
              style={{ marginBottom: '20px' }}
            />
            
            <Hits hitComponent={Hit} />
          </section>
        </div>
      </InstantSearch>
    </main>
  );
}

// 3. This is how each "Fashion Item" will look on the screen
function Hit({ hit }: any) {
  return (
    <div style={{ 
      border: '1px solid #eee', 
      borderRadius: '8px', 
      padding: '15px', 
      marginBottom: '20px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
    }}>
      {/* If you have images in your data, this displays them */}
      {hit.image_url && (
        <img 
          src={hit.image_url} 
          alt={hit.name} 
          style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }} 
        />
      )}
      <h3 style={{ margin: '10px 0 5px 0' }}>
        <Highlight attribute="name" hit={hit} />
      </h3>
      <p style={{ fontWeight: 'bold', color: '#2ecc71' }}>${hit.price}</p>
      <p style={{ fontSize: '0.8rem', color: '#888' }}>{hit.category}</p>
    </div>
  );
}