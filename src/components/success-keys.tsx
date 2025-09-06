"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import type { SuccessKeyItem } from "@/data/success-keys";
import { successKeyItems } from "@/data/success-keys";


export const constructCheckoutUrl = (baseUrl: string, slug: string) => {
  return `${baseUrl}?src=membros&upsell=${slug}`;
}

export function SuccessKeyCard({ item }: { item: SuccessKeyItem }) {
    return (
        <Card className="flex flex-col h-full text-left shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
            <div className="relative w-full aspect-square">
                <Image
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                />
            </div>
            <CardHeader className="flex-row items-start gap-4 space-y-0">
                <span className="text-4xl mt-1">{item.icon}</span>
                <div className="flex-1">
                    <CardTitle className="text-xl font-bold text-foreground leading-tight">{item.title}</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground">{item.subtitle}</CardDescription>
                </div>
                {item.badge && (
                <Badge variant={item.badge.variant} className="whitespace-nowrap">
                    {item.badge.text}
                </Badge>
                )}
            </CardHeader>
            <CardContent className="flex flex-col flex-1 justify-between gap-4 pt-0">
                <div className="text-center bg-primary/10 py-2 rounded-lg">
                    <p className="text-xl text-primary font-bold">+ R$ {item.price}</p>
                </div>
              <Button
                asChild
                size="lg"
                className="w-full text-md h-11"
              >
                <a
                  href={constructCheckoutUrl(item.checkoutUrl, item.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Comprar ${item.title}`}
                >
                  Quero comprar também!
                </a>
              </Button>
            </CardContent>
          </Card>
    )
}

export function SuccessKeys() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in">
        <div className="flex flex-col gap-2 text-center">
            <h1 className="text-4xl sm:text-5xl font-headline text-primary">🔑 Chaves do Sucesso Rápido</h1>
            <p className="text-md sm:text-lg text-muted-foreground">Itens opcionais para acelerar seus resultados. Adicione quando quiser.</p>
        </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {successKeyItems.map((item) => (
          <SuccessKeyCard item={item} key={item.slug} />
        ))}
      </div>
    </div>
  );
}
