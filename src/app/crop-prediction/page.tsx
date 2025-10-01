import PredictionClient from "./components/prediction-client";

export default function CropPredictionPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold">AI Crop Recommendation</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          Your farm’s optimal crop is predicted automatically based on your real-time weather and location.
        </p>
      </header>
      <PredictionClient />
    </div>
  );
}
