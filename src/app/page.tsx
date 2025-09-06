import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SuccessKeyCard } from "@/components/success-keys";
import { successKeyItems } from "@/data/success-keys";
import { CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function UpsellPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <Card className="max-w-4xl w-full shadow-2xl p-6 sm:p-8 text-center animate-in fade-in">
        <div className="flex flex-col items-center gap-4">
          <CheckCircle className="w-16 h-16 text-green-500" />
          <h1 className="text-3xl sm:text-4xl font-bold text-primary">Parabéns! Sua compra foi confirmada.</h1>
          <p className="text-lg sm:text-xl text-muted-foreground">Sua jornada para lucrar com o crochê já começou!</p>
        </div>

        <div className="my-8 space-y-4 text-left text-lg text-foreground/80 max-w-3xl mx-auto">
            <p>
                Você receberá um e-mail em instantes com todas as informações para acessar o conteúdo do curso.
                Por favor, verifique sua caixa de entrada e, caso não encontre, dê uma olhada na pasta de spam.
            </p>
        </div>

        <div className="bg-primary/10 p-6 rounded-lg border border-primary/20">
            <h2 className="text-2xl sm:text-3xl font-bold text-primary/90">Aproveite esta oportunidade única</h2>
            <p className="text-md text-muted-foreground mt-2 mb-6 max-w-3xl mx-auto">
                Mas espere! Antes de você ir para a área de alunas, temos uma oferta especial, disponível <strong>apenas agora, nesta página</strong>.
            </p>
            <p className="text-lg text-foreground/80 mb-6 max-w-3xl mx-auto">
                Você quer acelerar seus resultados e ter acesso às peças que mais vendem no mercado? Adicione agora à sua compra o nosso <strong>Pacote Exclusivo</strong>, que inclui:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
                {successKeyItems.map((item) => (
                    <SuccessKeyCard item={item} key={item.slug} />
                ))}
            </div>

            <p className="text-lg text-foreground/80 mt-6 mb-8 max-w-3xl mx-auto">
                Com esse pacote, suas chances de faturar mais com o crochê aumentam muito, e você terá acesso a um material que já ajudou milhares de artesãs a mudarem de vida.
            </p>
        </div>
        
        <div className="mt-8">
          <Button asChild size="lg" variant="outline">
            <Link href="/cursos">
              Não, obrigado. Ir para a área de membros
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>

      </Card>
    </div>
  );
}
