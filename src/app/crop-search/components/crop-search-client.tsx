"use client";

import { useState, useMemo } from 'react';
import { Input } from "@/components/ui/input";
import { crops } from '@/lib/crop-data';
import CropCard from './crop-card';
import { Search } from 'lucide-react';

export default function CropSearchClient() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCrops = useMemo(() => {
    if (!searchTerm) return crops;
    return crops.filter(crop =>
      crop.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div>
      <div className="relative mb-8 max-w-2xl mx-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search for crops like 'Rice', 'Wheat'..."
          className="w-full pl-10 h-12 text-lg"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      {filteredCrops.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCrops.map((crop, index) => (
            <CropCard 
              key={crop.id} 
              crop={crop} 
              style={{ animationDelay: `${index * 50}ms`, animation: 'fadeInUp 0.5s ease-out forwards', opacity: 0 }}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl text-muted-foreground">No crops found for "{searchTerm}"</p>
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
      `}</style>
    </div>
  );
}
