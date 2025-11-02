
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Header } from "@/components/layout/header";
import { ExplainerChat } from "@/components/explainer-chat";
import { CompanionChat } from "@/components/companion-chat";

export default function Home() {
  const [isChildSafe, setIsChildSafe] = useState(false);

  return (
    <>
      <Header isChildSafe={isChildSafe} onChildSafeChange={setIsChildSafe} />
      <main className="container mx-auto max-w-3xl py-12 px-4">
        <Tabs defaultValue="explainer">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="explainer">
              <span className="font-headline">Explainer</span>
            </TabsTrigger>
            <TabsTrigger value="companion">
              <span className="font-headline">Show Companion</span>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="explainer" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-3xl">
                  BBC Explainer
                </CardTitle>
                <CardDescription>
                  Get impartial, factual background on complex topics, sourced
                  from the BBC archives.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ExplainerChat isChildSafe={isChildSafe} />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="companion" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-3xl">
                  Show Companion
                </CardTitle>
                <CardDescription>
                  Chat with characters from your favorite BBC shows.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CompanionChat isChildSafe={isChildSafe} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </>
  );
}
