import CropSearchClient from "./components/crop-search-client";

export default function CropSearchPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-headline font-bold">Search for a Crop</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Find detailed information about your favorite crops.
        </p>
      </header>
      <CropSearchClient />
    </div>
  );
}
