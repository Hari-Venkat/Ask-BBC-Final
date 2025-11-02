
"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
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
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import type { Message } from "@/lib/types";
import { getExplanation } from "@/app/actions";
import { ChatMessage } from "./chat-message";

const formSchema = z.object({
  topic: z
    .string()
    .min(10, {
      message: "Please enter a topic with at least 10 characters.",
    })
    .max(200, {
      message: "Topic must not be longer than 200 characters.",
    }),
});

export function ExplainerChat({ isChildSafe }: { isChildSafe: boolean }) {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
    },
  });

  const { formState, reset } = form;

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const userMessage: Message = {
      id: nanoid(),
      role: "user",
      content: values.topic,
    };

    const assistantMessage: Message = {
      id: nanoid(),
      role: "assistant",
      content: "",
      isLoading: true,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    reset();

    try {
      const response = await getExplanation({
        topic: values.topic,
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
          "Sorry, we couldn't get an explanation at this time. Please try again.",
      });
    }
  }

  return (
    <div className="flex h-full flex-col gap-4">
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

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="relative flex items-center"
        >
          <FormField
            control={form.control}
            name="topic"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormControl>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      placeholder="e.g., Explain the history of the Israel-Palestine conflict"
                      className="pl-10"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage className="absolute -bottom-6 left-0" />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            disabled={formState.isSubmitting}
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
