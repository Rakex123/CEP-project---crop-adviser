"use client";

import { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from '@/components/ui/button';
import { Search, Wand2, Loader2 } from 'lucide-react';
import InfoCard, { type InfoItem } from './info-card';
import Link from 'next/link';
import { useDebounce } from '@/hooks/use-debounce';
import { runIntelligentSearch } from '@/app/actions';
import type { AgriBotIntelligentSearchOutput } from '@/ai/flows/agri-bot-intelligent-search-schemas';

export default function UnifiedSearchClient() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<AgriBotIntelligentSearchOutput | null>(null);
  
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const fetchSuggestions = useCallback(async (term: string) => {
    if (term.length < 1) {
      setAiResponse(null);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    const response = await runIntelligentSearch(term);
    setAiResponse(response);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchSuggestions(debouncedSearchTerm);
  }, [debouncedSearchTerm, fetchSuggestions]);
  
  // Close suggestions when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchContainerRef]);

  const handleSuggestionClick = (query: string) => {
    setSearchTerm(query);
    setIsFocused(false);
  };

  const displayItems: InfoItem[] = useMemo(() => {
    return (aiResponse?.results as InfoItem[] ?? []);
  }, [aiResponse]);
  
  const showSuggestions = isFocused && searchTerm.length > 0 && aiResponse?.suggestions;
  const showResults = debouncedSearchTerm.length > 0 && !isLoading && !showSuggestions;

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="text-4xl font-headline font-bold">Agricultural Knowledge Hub</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          Your intelligent guide to Indian agriculture. Search for crops, varieties, and location-specific farming information.
        </p>
      </header>

      <div className="sticky top-[calc(4rem+1px)] bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-20 py-4 -mx-4 px-4">
        <div className="relative max-w-3xl mx-auto" ref={searchContainerRef}>
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search crops, varieties, or ask 'cotton in Maharashtra'..."
            className="w-full pl-14 h-16 text-xl rounded-full shadow-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setIsFocused(true)}
          />
          {isLoading && <Loader2 className="absolute right-5 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground animate-spin" />}

          {showSuggestions && (
            <div className="absolute top-full mt-2 w-full bg-card rounded-lg shadow-lg border z-10 p-4">
              <h3 className="text-sm font-semibold text-muted-foreground px-2 mb-2">Suggestions</h3>
              <ul className="space-y-1">
                {aiResponse?.suggestions?.map((suggestion, index) => (
                  <li key={index}>
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-2"
                      onClick={() => handleSuggestionClick(suggestion.query)}
                    >
                      <Wand2 className="h-4 w-4 text-primary" />
                      <span>{suggestion.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {showResults ? (
        displayItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayItems.map((item, index) => (
              <Link 
                key={item.id} 
                href={`/crop-search/${item.type}/${item.id}?name=${encodeURIComponent(item.name)}&imageUrl=${encodeURIComponent(item.imageUrl)}&imageHint=${encodeURIComponent(item.imageHint)}`}
                passHref
              >
                  <InfoCard
                  item={item}
                  style={{ animationDelay: `${index * 50}ms`, opacity: 0 }}
                  />
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-2xl font-headline text-muted-foreground">No direct results for "{debouncedSearchTerm}"</p>
            <p className="text-md mt-2">Try using one of the suggestions, or refine your search.</p>
          </div>
        )
      ) : null}
       <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .info-card-animate {
            animation: fadeInUp 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
