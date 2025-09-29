"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { collection, query, orderBy, getDocs, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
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

export default function DashboardClient() {
    const { user } = useAuth();
    const [predictions, setPredictions] = useState<Prediction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchPredictions() {
            if (!user) {
                setLoading(false);
                return;
            };

            try {
                const q = query(collection(db, "users", user.uid, "predictions"), orderBy("createdAt", "desc"));
                const querySnapshot = await getDocs(q);
                const userPredictions = querySnapshot.docs.map(doc => {
                    const data = doc.data();
                    return {
                        id: doc.id,
                        ...data,
                        createdAt: (data.createdAt as Timestamp).toDate().toLocaleDateString(),
                    } as Prediction;
                });
                setPredictions(userPredictions);
            } catch (error) {
                console.error("Error fetching predictions: ", error);
            } finally {
                setLoading(false);
            }
        }

        fetchPredictions();
    }, [user]);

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
