import PredictionClient from "./components/prediction-client";

export default function CropPredictionPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold">Crop Recommendation</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Enter your farm's conditions to find the most suitable crop.
        </p>
      </header>
      <PredictionClient />
    </div>
  );
}
