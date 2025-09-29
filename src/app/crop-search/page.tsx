import UnifiedSearchClient from "./components/unified-search-client";

export default function UnifiedSearchPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-headline font-bold">Agricultural Knowledge Base</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Search for crops, pesticides, and agricultural information.
        </p>
      </header>
      <UnifiedSearchClient />
    </div>
  );
}
