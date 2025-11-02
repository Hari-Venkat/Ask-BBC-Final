
"use client";

import { useState, useRef, useEffect } from "react";
import { useForm, useForm as useRHF } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { nanoid } from "nanoid";
import { Search, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import type { Message } from "@/lib/types";
import { getCharacterResponse } from "@/app/actions";
import { ChatMessage } from "./chat-message";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const configSchema = z.object({
  showName: z.string().min(1, "Show name is required."),
  characterName: z.string().min(1, "Character name is required."),
});

const chatSchema = z.object({
  prompt: z
    .string()
    .min(1, "Please enter a prompt.")
    .max(200, "Prompt must not be longer than 200 characters."),
});

export function CompanionChat({ isChildSafe }: { isChildSafe: boolean }) {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [config, setConfig] = useState<z.infer<typeof configSchema> | null>(
    null
  );
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const configForm = useForm<z.infer<typeof configSchema>>({
    resolver: zodResolver(configSchema),
    defaultValues: { showName: "", characterName: "" },
  });

  const chatForm = useForm<z.infer<typeof chatSchema>>({
    resolver: zodResolver(chatSchema),
    defaultValues: { prompt: "" },
  });

  const { formState: chatFormState, reset: resetChat } = chatForm;

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  function onConfigSubmit(values: z.infer<typeof configSchema>) {
    setConfig(values);
  }

  async function onChatSubmit(values: z.infer<typeof chatSchema>) {
    if (!config) return;

    const userMessage: Message = {
      id: nanoid(),
      role: "user",
      content: values.prompt,
    };
    const assistantMessage: Message = {
      id: nanoid(),
      role: "assistant",
      content: "",
      isLoading: true,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    resetChat();

    try {
      const response = await getCharacterResponse({
        ...config,
        userInput: values.prompt,
        isChildSafe,
      });
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessage.id
            ? { ...msg, content: response, isLoading: false }
            : msg
        )
      );
    } catch (error) {
      setMessages((prev) =>
        prev.filter((msg) => msg.id !== assistantMessage.id)
      );
      toast({
        variant: "destructive",
        title: "An Error Occurred",
        description:
          "Sorry, we couldn't get a response at this time. Please try again.",
      });
    }
  }

  if (!config) {
    return (
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="font-headline text-xl">
            Configure Your Chat
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...configForm}>
            <form
              onSubmit={configForm.handleSubmit(onConfigSubmit)}
              className="space-y-4"
            >
              <FormField
                control={configForm.control}
                name="showName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Show Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Sherlock" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={configForm.control}
                name="characterName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Character Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Sherlock Holmes" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">Start Chatting</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="text-sm text-muted-foreground">
        Chatting with <span className="font-bold">{config.characterName}</span>{" "}
        from <span className="font-bold">{config.showName}</span>.{" "}
        <Button variant="link" className="p-0 h-auto" onClick={() => {
            setConfig(null);
            setMessages([]);
        }}>
          Change?
        </Button>
      </div>
      <ScrollArea className="flex-1 w-full pr-4" ref={scrollAreaRef}>
        <div className="space-y-4 h-full">
          {messages.length === 0 && (
            <div className="flex h-full items-center justify-center">
              <p className="text-muted-foreground">
                Ask a question to start the conversation.
              </p>
            </div>
          )}
          {messages.map((m) => (
            <ChatMessage key={m.id} message={m} />
          ))}
        </div>
      </ScrollArea>

      <Form {...chatForm}>
        <form
          onSubmit={chatForm.handleSubmit(onChatSubmit)}
          className="relative flex items-center"
        >
          <FormField
            control={chatForm.control}
            name="prompt"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormControl>
                  <div className="relative">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="e.g., What was your first case?" {...field} className="pl-10" />
                  </div>
                </FormControl>
                <FormMessage className="absolute -bottom-6 left-0" />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            disabled={chatFormState.isSubmitting}
            size="icon"
            className="ml-2 flex-shrink-0"
          >
            <Send className="h-5 w-5" />
             <span className="sr-only">Ask</span>
          </Button>
        </form>
      </Form>
    </div>
  );
}
