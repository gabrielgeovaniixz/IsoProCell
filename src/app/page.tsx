import { Bench } from "@/components/Bench";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Method } from "@/components/Method";
import { MotionRoot } from "@/components/motion";
import { OrderProvider } from "@/components/Order";
import { Regions } from "@/components/Regions";
import { Road } from "@/components/Road";
import { Services } from "@/components/Services";
import { Team } from "@/components/Team";

export default function Page() {
  return (
    <MotionRoot>
      <OrderProvider>
        <a href="#conteudo" className="sr-only z-50 bg-verde p-4 font-semibold focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Ir para o conteúdo</a>
        <Header />
        <main id="conteudo">
          <Hero />
          <Method />
          <Road />
          <Services />
          <Bench />
          <Team />
        </main>
        <Regions />
      </OrderProvider>
    </MotionRoot>
  );
}
