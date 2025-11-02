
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
