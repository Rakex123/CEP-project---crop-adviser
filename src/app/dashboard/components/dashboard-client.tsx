"use client";

import { useEffect, useState } from "react";
import HistoryTable from "./history-table";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface Prediction {
    id: string;
    crop: string;
    reason: string;
    inputs: Record<string, any>;
    createdAt: string;
}

const dummyPredictions: Prediction[] = [
    { id: '1', crop: 'Rice', reason: 'High rainfall and loamy soil are perfect.', inputs: { temperature: 28, rainfall: 1800, humidity: 80, soilType: 'Loamy' }, createdAt: new Date().toLocaleDateString() },
    { id: '2', crop: 'Wheat', reason: 'Moderate temperature and rainfall are ideal.', inputs: { temperature: 22, rainfall: 700, humidity: 60, soilType: 'Loamy' }, createdAt: new Date(Date.now() - 86400000 * 2).toLocaleDateString() },
    { id: '3', crop: 'Maize (Corn)', reason: 'Warm weather and good soil match.', inputs: { temperature: 26, rainfall: 900, humidity: 75, soilType: 'Sandy Loam' }, createdAt: new Date(Date.now() - 86400000 * 5).toLocaleDateString() },
];


export default function DashboardClient() {
    const [predictions, setPredictions] = useState<Prediction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate fetching data
        setTimeout(() => {
            setPredictions(dummyPredictions);
            setLoading(false);
        }, 1000);
    }, []);

    if (loading) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
        )
    }

    if (predictions.length === 0) {
        return (
            <Card className="text-center py-16">
                <CardHeader>
                    <CardTitle>No Predictions Yet</CardTitle>
                    <CardDescription>
                        You haven't made any crop predictions. Let's find the perfect crop for your land!
                    </CardDescription>
                </CardHeader>
                <Button asChild>
                    <Link href="/crop-prediction">Get First Recommendation</Link>
                </Button>
            </Card>
        );
    }

    return <HistoryTable predictions={predictions} />;
}