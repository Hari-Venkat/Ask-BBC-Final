import Image from "next/image";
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
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const explainerImage = PlaceHolderImages.find(
    (p) => p.id === "explainer-hero"
  );
  const companionImage = PlaceHolderImages.find(
    (p) => p.id === "companion-hero"
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto max-w-3xl py-8 px-4">
          <Tabs defaultValue="explainer" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="explainer">
                <span className="font-headline">Explainer</span>
              </TabsTrigger>
              <TabsTrigger value="companion">
                <span className="font-headline">Show Companion</span>
              </TabsTrigger>
            </TabsList>
            <TabsContent value="explainer">
              <Card className="mt-4">
                {explainerImage && (
                  <div className="aspect-video overflow-hidden rounded-t-lg border-b">
                    <Image
                      src={explainerImage.imageUrl}
                      alt={explainerImage.description}
                      width={800}
                      height={400}
                      className="h-full w-full object-cover"
                      data-ai-hint={explainerImage.imageHint}
                      priority
                    />
                  </div>
                )}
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
                  <ExplainerChat />
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="companion">
              <Card className="mt-4">
                {companionImage && (
                  <div className="aspect-video overflow-hidden rounded-t-lg border-b">
                    <Image
                      src={companionImage.imageUrl}
                      alt={companionImage.description}
                      width={800}
                      height={400}
                      className="h-full w-full object-cover"
                      data-ai-hint={companionImage.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-3xl">
                    Show Companion
                  </CardTitle>
                  <CardDescription>
                    Chat with characters from your favorite BBC shows.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CompanionChat />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
