import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CoZabracNaDlugiLot() {
  return (
    <>
      <SEO 
        title="Co zabrać na długi lot? Lista niezbędników - FlyStories.info"
        description="Komfort w klasie ekonomicznej jest możliwy. Lista rzeczy, które uratują Cię podczas 10-godzinnego lotu."
        image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80"
        url="https://flystories.info/poradniki-light/co-zabrac-na-dlugi-lot"
        type="article"
        publishedTime="2026-01-03T14:00:00Z"
        author="FlyStories Team"
      />
      
      <div className="min-h-screen bg-white">
        <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <nav className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-blue-700 bg-clip-text text-transparent">
                FlyStories
              </Link>
              <div className="hidden md:flex items-center gap-6">
                <Link href="/historie" className="text-slate-700 hover:text-sky-600 transition-colors">Historie</Link>
                <Link href="/poradniki-light" className="text-sky-600 font-medium">Poradniki</Link>
                <Link href="/o-nas" className="text-slate-700 hover:text-sky-600 transition-colors">O nas</Link>
              </div>
            </div>
          </nav>
        </header>

        <main className="container mx-auto px-4 py-8">
          <Link href="/poradniki-light" className="inline-flex items-center text-slate-500 hover:text-sky-600 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Wróć do poradników
          </Link>

          <article className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8">
              Co zabrać na długi lot? Lista przetrwania
            </h1>

            <div className="prose prose-lg prose-slate max-w-none">
              <p className="lead text-xl text-slate-600 mb-8">
                10 godzin w metalowej rurze 10 km nad ziemią? To brzmi jak wyzwanie. Ale z odpowiednim ekwipunkiem w bagażu podręcznym, wyjdziesz z tego (prawie) bez szwanku.
              </p>

              <h3>Święta Trójca Komfortu</h3>
              <ul className="space-y-4 list-none pl-0">
                <li className="flex gap-3 items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <div>
                    <strong>Słuchawki z redukcją szumu (ANC).</strong> 
                    Absolutna podstawa. Wytłumią płacz dziecka w rzędzie 14 i szum silników.
                  </div>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <div>
                    <strong>Opaska na oczy (dobra jakość).</strong> 
                    Nie ta cienka z zestawu linii lotniczej. Zainwestuj w profilowaną opaskę, która nie uciska powiek.
                  </div>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <div>
                    <strong>Poduszka podróżna "rogad".</strong> 
                    Twój kark Ci podziękuje.
                  </div>
                </li>
              </ul>

              <h3>Higiena i Dobre Samopoczucie</h3>
              <p>Powietrze w samolocie jest tak suche jak na pustyni. Dlatego potrzebujesz:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Pusta butelka na wodę (napełnij po kontroli bezpieczeństwa). Pij dużo!</li>
                <li>Krem nawilżający i pomadka ochronna.</li>
                <li>Krople do oczu (szczególnie jeśli nosisz soczewki – najlepiej zdejmij je na czas lotu).</li>
                <li>Szczoteczka do zębów i mała pasta. Umycie zębów przed lądowaniem to +100 do człowieczeństwa.</li>
              </ul>

              <h3>Elektronika</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Powerbank (nie każde siedzenie ma działające USB).</li>
                <li>Kabel do ładowania.</li>
                <li>Tablet/Kindle z załadowanymi filmami i książkami offline.</li>
              </ul>

              <div className="mt-8 bg-slate-50 p-6 rounded-lg">
                <h4 className="font-bold mb-2">Pro tip: Ubranie "na cebulkę"</h4>
                <p className="text-sm">
                  W samolocie bywa raz gorąco, raz lodowato. Ubierz się warstwowo. Duży szal może służyć jako dodatkowy koc. I na miłość boską – nie zdejmuj butów, jeśli nie masz czystych skarpetek!
                </p>
              </div>

              <div className="mt-12 p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">📋 Jeden punkt, którego nie spakujesz: Twoje prawa</h3>
                <p className="text-slate-700 mb-6">
                  Możesz zabrać najlepsze słuchawki, najwygodniejszą poduszkę i ulubione przekąski. Ale jeśli lot się opóźni o kilka godzin, żaden gadżet tego nie naprawi. Dlatego warto wiedzieć, że opóźnienia i odwołania często kwalifikują się do odszkodowania 250-600 EUR.
                </p>
                <p className="text-slate-700 mb-6">
                  Zachowaj kartę pokładową i dokumentację lotu. A jeśli coś pójdzie nie tak, sprawdź swoje roszczenie na <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold hover:underline">ClaimWinger.com</a> – platforma, która walczy o Twoje prawa bez żadnych kosztów z góry.
                </p>
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                  <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer">
                    Poznaj swoje prawa pasażera
                  </a>
                </Button>
              </div>
            </div>
          </article>
        </main>
      </div>
    </>
  );
}