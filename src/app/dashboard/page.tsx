import { getDocs, collection, query, orderBy } from "firebase/firestore";
import { db, auth } from "@/lib/firebase";
import DashboardClient from "./components/dashboard-client";
import { cookies } from "next/headers";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// This is a simplified way to get user on server. In a real app, you'd use a more robust session management.
async function getPredictions(userId: string) {
    if (!userId) return [];
    try {
        const q = query(collection(db, "users", userId, "predictions"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt.toDate().toLocaleDateString(),
        }));
    } catch (error) {
        console.error("Error fetching predictions: ", error);
        return [];
    }
}


export default async function DashboardPage() {
    // This is a hacky way to get the user ID on the server without proper session management.
    // We are assuming the client has set the user info in a cookie or we can decode the auth token.
    // For this example, we will assume we cannot get the user on the server and will fetch on client.
    
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold">Your Dashboard</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Review your past crop predictions and insights.
        </p>
      </header>
      <DashboardClient />
    </div>
  );
}
