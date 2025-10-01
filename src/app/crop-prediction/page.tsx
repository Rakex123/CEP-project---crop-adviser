import PredictionClient from "./components/prediction-client";

export default function CropPredictionPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold">AI Crop Recommendation</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          Get an instant recommendation. Use your current location for an automatic analysis or enter conditions manually.
        </p>
      </header>
      <PredictionClient />
    </div>
  );
}
