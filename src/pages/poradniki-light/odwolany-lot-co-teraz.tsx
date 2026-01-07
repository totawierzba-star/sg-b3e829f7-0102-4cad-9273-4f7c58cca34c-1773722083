import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowLeft, XCircle, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function OdwolanyLotCoTeraz() {
  return (
    <>
      <SEO 
        title="Odwołany lot – co teraz? Praktyczny przewodnik"
        description="Twój lot został odwołany? Sprawdź, co możesz zrobić, jakie masz prawa i jak uzyskać zwrot pieniędzy lub odszkodowanie."
        image="https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800&q=80"
        url="https://flystories.info/poradniki-light/odwolany-lot-co-teraz"
        type="article"
        publishedTime="2026-01-06T09:00:00Z"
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
            <header className="mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm font-medium mb-4">
                <XCircle className="w-4 h-4" /> Odwołany lot
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                Odwołany lot – co teraz? Praktyczny plan działania
              </h1>
              <p className="text-xl text-slate-600 font-serif italic">
                SMS z informacją "Your flight has been cancelled" potrafi zepsuć dzień. 
                Ale to nie koniec świata – jeśli wiesz, co robić.
              </p>
            </header>

            <div className="aspect-video relative rounded-xl overflow-hidden mb-12 bg-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=1200&q=80"
                alt="Odwołany lot na tablicy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-a:text-sky-600 hover:prose-a:text-sky-700">
              <p className="text-xl font-semibold text-slate-900">
                Dzień przed wylotem dostajesz SMS: "Z powodu strajku kontrolerów ruchu lotniczego, Twój lot został odwołany." Co robisz?
              </p>

              <h3>Krok 1: Zachowaj spokój (i dowody)</h3>
              <p>
                Pierwsza zasada: nie panikuj. Druga zasada: zachowaj wszystkie dowody. Zrób screenshot SMS-a, e-maila, zapis z aplikacji – cokolwiek, co potwierdza, że lot został odwołany i kiedy się o tym dowiedziałeś.
              </p>

              <p>
                Dlaczego to ważne? Bo to będzie twój klucz do rekompensaty. Linie lotnicze często "zapominają" o obowiązkach, więc ty musisz mieć twarde dane.
              </p>

              <h3>Krok 2: Sprawdź, dlaczego lot został odwołany</h3>
              <p>
                To kluczowe pytanie. Od przyczyny zależy, czy dostaniesz odszkodowanie, czy tylko zwrot pieniędzy.
              </p>

              <div className="grid md:grid-cols-2 gap-6 my-8 not-prose">
                <div className="bg-green-50 border-l-4 border-green-500 p-5 rounded-r-lg">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-green-900 mb-2">Przyczyny dające prawo do odszkodowania:</h4>
                      <ul className="text-sm text-green-800 space-y-1 mb-0">
                        <li>• Problemy techniczne samolotu</li>
                        <li>• Brak załogi</li>
                        <li>• Overbooking</li>
                        <li>• Strajki pracowników linii</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-amber-900 mb-2">"Nadzwyczajne okoliczności" (bez odszkodowania):</h4>
                      <ul className="text-sm text-amber-800 space-y-1 mb-0">
                        <li>• Ekstremalna pogoda</li>
                        <li>• Strajki kontrolerów lotów</li>
                        <li>• Zagrożenie bezpieczeństwa</li>
                        <li>• Pandemia</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <h3>Krok 3: Twoje opcje</h3>
              <p>
                Gdy lot zostaje odwołany, linie lotnicze MUSZĄ zaproponować ci:
              </p>

              <ol>
                <li><strong>Lot zastępczy</strong> – możliwie najszybszy, na tej samej trasie</li>
                <li><strong>Zmianę trasy</strong> – jeśli bezpośredni lot jest niedostępny</li>
                <li><strong>Zwrot pieniędzy</strong> – pełen zwrot za niewykorzystany bilet</li>
              </ol>

              <p>
                I uwaga: jeśli lot jest odwołany na mniej niż 14 dni przed wylotem (a przyczyna NIE jest "nadzwyczajną okolicznością"), możesz ubiegać się o odszkodowanie:
              </p>

              <ul>
                <li>Do 1500 km – <strong>250 EUR</strong></li>
                <li>1500-3500 km – <strong>400 EUR</strong></li>
                <li>Powyżej 3500 km – <strong>600 EUR</strong></li>
              </ul>

              <h3>Krok 4: Opieka ze strony linii lotniczych</h3>
              <p>
                Jeśli musisz czekać na lot zastępczy, linie są zobowiązane zapewnić ci:
              </p>

              <ul>
                <li>🍽️ <strong>Posiłki i napoje</strong> (proporcjonalnie do czasu oczekiwania)</li>
                <li>📞 <strong>Dwa telefony/e-maile</strong></li>
                <li>🏨 <strong>Nocleg</strong> (jeśli lot jest następnego dnia) + transport do hotelu</li>
              </ul>

              <p>
                Nie czekaj, aż ktoś ci to zaoferuje. Podejdź do stanowiska obsługi i zapytaj wprost: "Przysługuje mi opieka zgodnie z rozporządzeniem 261/2004. Gdzie mogę odebrać vouchery na posiłek?"
              </p>

              <h3>Przykład z życia: Odwołany lot do Londynu</h3>
              <p>
                Moja koleżanka leciała na weekend do Londynu. Dzień przed wylotem dostała SMS: "Flight cancelled due to technical issues." Zdenerwowana zadzwoniła do infolinii. Zaproponowano jej lot... za trzy dni.
              </p>

              <p>
                Co zrobiła? Poprosiła o zwrot pieniędzy, kupiła bilet u konkurencji (droższy o 150 zł) i następnego dnia poleciała zgodnie z planem. Potem złożyła reklamację: dostała zwrot za oryginalny bilet + 250 euro odszkodowania + różnicę w cenie nowego biletu.
              </p>

              <p className="font-semibold">
                Dlaczego jej się udało? Bo wiedziała, jakie ma prawa. I nie bała się ich egzekwować.
              </p>

              <div className="mt-12 p-8 bg-sky-50 rounded-2xl border border-sky-100 not-prose">
                <h3 className="text-2xl font-bold text-slate-900 mb-4 text-center">Odwołany lot to nie twoja wina</h3>
                <p className="text-slate-600 mb-8 text-center max-w-xl mx-auto text-lg">
                  Linie lotnicze mają wobec ciebie konkretne obowiązki. Nie zgadzaj się na mniej, niż ci się należy.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-8 py-6 h-auto text-lg">
                    <a href="https://claimwinger.com/pl/odwolany-lot" target="_blank" rel="noopener noreferrer">
                      Sprawdź odszkodowanie →
                    </a>
                  </Button>
                </div>
              </div>

              <h3>Najważniejsze: nie daj się zbyć ogólnikami</h3>
              <p>
                Linie lotnicze liczą na to, że większość pasażerów nie zna swoich praw. Będą mówić "to siła wyższa", "nadzwyczajne okoliczności", "nic nie możemy zrobić".
              </p>

              <p>
                Twoja odpowiedź powinna być zawsze taka sama: "Rozumiem. Proszę o pisemne potwierdzenie przyczyny odwołania oraz numer referencyjny mojej reklamacji."
              </p>

              <p>
                Kiedy widzą, że wiesz, co robisz, nagle sprawy przebiegają sprawniej.
              </p>
            </div>
          </article>
        </main>

        <footer className="bg-slate-900 text-slate-300 py-8 mt-16">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm">© {new Date().getFullYear()} FlyStories.info. Wszystkie prawa zastrzeżone.</p>
          </div>
        </footer>
      </div>
    </>
  );
}