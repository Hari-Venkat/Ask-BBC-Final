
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
    <div className="flex h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-hidden">
        <div className="container mx-auto flex h-full max-w-3xl flex-col py-4 px-4">
          <Tabs defaultValue="explainer" className="flex flex-1 flex-col">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="explainer">
                <span className="font-headline">Explainer</span>
              </TabsTrigger>
              <TabsTrigger value="companion">
                <span className="font-headline">Show Companion</span>
              </TabsTrigger>
            </TabsList>
            <TabsContent
              value="explainer"
              className="mt-4 flex-1 overflow-hidden"
            >
              <Card className="flex h-full flex-col">
                <CardHeader>
                  <CardTitle className="font-headline text-3xl">
                    BBC Explainer
                  </CardTitle>
                  <CardDescription>
                    Get impartial, factual background on complex topics, sourced
                    from the BBC archives.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 overflow-hidden">
                  <ExplainerChat />
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent
              value="companion"
              className="mt-4 flex-1 overflow-hidden"
            >
              <Card className="flex h-full flex-col">
                <CardHeader>
                  <CardTitle className="font-headline text-3xl">
                    Show Companion
                  </CardTitle>
                  <CardDescription>
                    Chat with characters from your favorite BBC shows.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 overflow-hidden">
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
