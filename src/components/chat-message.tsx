"use client";

import type { Message } from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  Bot,
  User,
  Loader2,
  Sparkles,
  Link as LinkIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

function isExplainerOutput(
  content: any
): content is { summary: string; citations: { title: string; url: string }[] } {
  return content && typeof content.summary === "string";
}

function isCompanionOutput(
  content: any
): content is {
  characterResponse: string;
  behindTheScenesFact?: string;
} {
  return content && typeof content.characterResponse === "string";
}

export function ChatMessage({ message }: { message: Message }) {
  const { role, content, isLoading } = message;
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex items-start gap-3",
        isUser && "justify-end"
      )}
    >
      {!isUser && (
        <Avatar className="h-8 w-8">
          <AvatarFallback>
            <Bot className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}

      <div
        className={cn(
          "max-w-xl rounded-lg border p-3",
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-card"
        )}
      >
        <div className="prose-sm text-foreground dark:prose-invert prose-p:leading-relaxed">
          {isLoading ? (
            <div className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Thinking...</span>
            </div>
          ) : typeof content === "string" ? (
            <p className="text-inherit">{content}</p>
          ) : isExplainerOutput(content) ? (
            <div>
              <p>{content.summary}</p>
              {content.citations && content.citations.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-semibold text-sm mb-2">Sources</h4>
                  <ul className="space-y-2">
                    {content.citations.map((citation, index) => (
                      <li key={`${citation.url}-${index}`}>
                        <a
                          href={citation.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start gap-2 text-primary hover:underline"
                        >
                          <LinkIcon className="h-4 w-4 flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{citation.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : isCompanionOutput(content) ? (
            <div>
              <p>{content.characterResponse}</p>
              {content.behindTheScenesFact && (
                <Card className="mt-4 border-accent/50 bg-accent/5">
                  <CardHeader className="flex-row items-center gap-2 space-y-0 p-3">
                    <Sparkles className="h-5 w-5 text-accent" />
                    <CardTitle className="font-headline text-md text-accent">
                      Behind the Scenes
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-3 pt-0">
                    <p className="text-sm text-accent-foreground/90">
                      {content.behindTheScenesFact}
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          ) : null}
        </div>
      </div>

      {isUser && (
        <Avatar className="h-8 w-8">
          <AvatarFallback>
            <User className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
