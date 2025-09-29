"use client";

import { useState, useMemo } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { crops, type Crop } from '@/lib/crop-data';
import { pesticides, type Pesticide } from '@/lib/pesticide-data';
import InfoCard, { type InfoItem } from './info-card';
import Link from 'next/link';

// Combine all data sources into a single array of InfoItem
const allInfoItems: InfoItem[] = [
  ...crops.map(c => ({ ...c, type: 'crop' as const })),
  ...pesticides.map(p => ({ ...p, type: 'pesticide' as const })),
];

export default function UnifiedSearchClient() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'crop' | 'pesticide'>('all');

  const filteredItems = useMemo(() => {
    let items = allInfoItems;

    if (filter !== 'all') {
      items = items.filter(item => item.type === filter);
    }
    
    if (!searchTerm.trim()) return items;
    
    const lowercasedTerm = searchTerm.toLowerCase();
    
    return items.filter(item => {
      // Check name and description for all items
      if (item.name.toLowerCase().includes(lowercasedTerm) || item.description.toLowerCase().includes(lowercasedTerm)) {
        return true;
      }
      
      // Check type keyword
      if (item.type.toLowerCase().includes(lowercasedTerm)) {
        return true;
      }
      
      // Additional checks for specific types
      if (item.type === 'crop') {
        if (item.soil.toLowerCase().includes(lowercasedTerm)) return true;
      } else if (item.type === 'pesticide') {
        if (item.target.toLowerCase().includes(lowercasedTerm) || item.composition.toLowerCase().includes(lowercasedTerm)) return true;
      }

      return false;
    });
  }, [searchTerm, filter]);

  return (
    <div>
      <div className="relative mb-8 max-w-3xl mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search for crops, pesticides, treatments..."
          className="w-full pl-14 h-16 text-xl rounded-full shadow-lg"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

       <div className="flex justify-center gap-2 mb-12">
        <Button variant={filter === 'all' ? 'default' : 'outline'} onClick={() => setFilter('all')} className="rounded-full">
          All
        </Button>
        <Button variant={filter === 'crop' ? 'default' : 'outline'} onClick={() => setFilter('crop')} className="rounded-full">
          Crops
        </Button>
        <Button variant={filter === 'pesticide' ? 'default' : 'outline'} onClick={() => setFilter('pesticide')} className="rounded-full">
          Pesticides
        </Button>
      </div>

      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <Link key={item.id} href={`/crop-search/${item.type}/${item.id}`} passHref>
                <InfoCard
                item={item}
                style={{ animationDelay: `${index * 30}ms` }}
                />
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-2xl font-headline text-muted-foreground">No results found for "{searchTerm}"</p>
          <p className="text-md mt-2">Try searching for something else, like "Rice", "Pesticide", or "Aphids".</p>
        </div>
      )}
       <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .info-card-animate {
            opacity: 0;
            animation: fadeInUp 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
