import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowLeft, Wifi, Battery, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function JakPrzetrwacOpoznienie() {
  return (
    <>
      <SEO 
        title="Jak przetrwać opóźnienie na lotnisku i nie zwariować - FlyStories.info"
        description="Praktyczny poradnik survivalowy. Co robić, gdy tablica odlotów świeci na czerwono. Jedzenie, internet i prawa pasażera."
        image="https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800&q=80"
        url="https://flystories.info/poradniki-light/jak-przetrwac-opoznienie"
        type="article"
        publishedTime="2026-01-04T10:00:00Z"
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
              Jak przetrwać opóźnienie na lotnisku i nie zwariować?
            </h1>

            <div className="prose prose-lg prose-slate max-w-none">
              <p className="lead text-xl text-slate-600 mb-8">
                Stało się. Twój lot ma 4 godziny opóźnienia. Zamiast panikować, weź głęboki oddech. Oto plan działania.
              </p>

              <h3>1. Znajdź gniazdko (zanim zrobią to inni)</h3>
              <p>
                To brzmi trywialnie, ale w momencie ogłoszenia dużego opóźnienia, gniazdka elektryczne stają się najcenniejszym zasobem na terminalu. Naładuj telefon, powerbank i laptopa. Będziesz ich potrzebować do kontaktu ze światem i zabijania czasu.
              </p>

              <h3>2. Upomnij się o swoje</h3>
              <p>
                Jeśli opóźnienie wynosi ponad 2 godziny, linia lotnicza ma obowiązek zapewnić Ci posiłek i napoje (zazwyczaj w formie vouchera). Nie bój się podejść do stanowiska obsługi i o to zapytać. To nie jest ich dobra wola, to ich obowiązek.
              </p>
              
              <div className="bg-sky-50 p-4 rounded-lg border border-sky-100 my-4 not-prose">
                 <p className="text-sm">
                   Szczegóły dotyczące "prawa do opieki" znajdziesz na <a href="https://wise-flight.info" className="text-sky-600 font-medium hover:underline">wise-flight.info</a>.
                 </p>
              </div>

              <h3>3. Zorganizuj bazę</h3>
              <p>
                Nie siedź na twardym krzesełku przy samej bramce, gdzie jest największy tłok i nerwowa atmosfera. Odejdź kawałek dalej. Poszukaj strefy relaksu, pustych bramek obok lub kawiarni z wygodnymi fotelami.
              </p>

              <h3>4. Wykorzystaj czas</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Ściągnij filmy na Netflixa (lotniskowe Wi-Fi zazwyczaj daje radę).</li>
                <li>Zrób porządek w zdjęciach w telefonie (w końcu masz na to czas).</li>
                <li>Poczytaj książkę, którą wozisz w plecaku od pół roku.</li>
              </ul>

              <div className="mt-8 border-t pt-8">
                <p className="font-semibold mb-4">Pamiętaj:</p>
                <p>
                  Jeśli opóźnienie przekroczy 3 godziny przy przylocie do celu, możesz mieć prawo do odszkodowania (250-600 EUR). Nie wyrzucaj karty pokładowej!
                </p>
                <Button className="mt-4" variant="outline">
                  <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer">Sprawdź czy należy Ci się kasa</a>
                </Button>
              </div>

              <div className="mt-12 p-8 bg-sky-50 rounded-2xl border border-sky-100">
                <h3 className="text-xl font-bold text-slate-900 mb-4">💡 Pro tip dla mądrych podróżnych</h3>
                <p className="text-slate-600 mb-6">
                  Większość pasażerów nie wie, że opóźnienie to nie tylko strata czasu, ale często też realna kasa do odzyskania. Jeśli Twój lot miał 3+ godziny opóźnienia, możesz otrzymać od 250 do 600 EUR odszkodowania od linii lotniczej. To nie jest łaska, to prawo unijne.
                </p>
                <p className="text-slate-600 mb-6">
                  Nie musisz walczyć z liniami lotniczymi samodzielnie. Platformy takie jak <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer" className="text-sky-600 font-semibold hover:underline">ClaimWinger</a> robią to za Ciebie – bez żadnych kosztów z góry. Płacisz tylko jeśli wygrają Twoją sprawę.
                </p>
                <Button size="lg" className="bg-sky-600 hover:bg-sky-700 text-white font-semibold w-full sm:w-auto">
                  <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    Sprawdź darmowo swoje roszczenie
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