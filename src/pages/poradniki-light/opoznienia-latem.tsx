import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowLeft, Sun, CloudRain, Users, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function OpoznieniaLatem() {
  return (
    <>
      <SEO 
        title="Dlaczego linie lotnicze tak często się spóźniają latem?"
        description="Analiza przyczyn letnich opóźnień: strajki, pogoda i przeciążenie infrastruktury. Dowiedz się, co dzieje się za kulisami."
        image="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&q=80"
        url="https://flystories.info/poradniki-light/opoznienia-latem"
        type="article"
        publishedTime="2026-01-02T10:00:00Z"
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-sm font-medium mb-4">
                <Sun className="w-4 h-4" /> Sezon letni
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                Dlaczego Twój wakacyjny lot ma opóźnienie?
              </h1>
              <p className="text-xl text-slate-600 font-serif italic">
                Stoisz przy bramce, w ręku trzymasz paszport, a na tablicy znów pojawia się "DELAYED". 
                Dlaczego dzieje się to najczęściej w lipcu i sierpniu?
              </p>
            </header>

            <div className="aspect-video relative rounded-xl overflow-hidden mb-12 bg-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=1200&q=80"
                alt="Tablica odlotów"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-a:text-sky-600 hover:prose-a:text-sky-700">
              <p>
                Każdego lata scenariusz się powtarza. Media donoszą o chaosie na lotniskach, zagubionych bagażach i koczujących turystach. Czy to pech? Nie, to statystyka i splot kilku czynników, które latem uderzają ze zdwojoną siłą.
              </p>

              <h3>1. Tłok w niebie i na ziemi</h3>
              <p>
                Wyobraź sobie autostradę w godzinach szczytu. Teraz przenieś to na niebo. W Europie przestrzeń powietrzna jest ograniczona. W szczycie sezonu wakacyjnego liczba samolotów drastycznie rośnie. Kontrolerzy ruchu lotniczego muszą zachować bezpieczne odstępy między maszynami, co często oznacza, że Twój samolot musi "czekać w kolejce" na start lub lądowanie.
              </p>
              <p>
                Przykładem skrajnego przeciążenia był{" "}
                <a 
                  href="https://rekompensatalot.info/paraliz-lotniska-amsterdam" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sky-600 hover:text-sky-700 underline font-medium"
                >
                  paraliż lotniska Amsterdam
                </a>
                , gdzie problemy kadrowe i techniczne doprowadziły do masowych opóźnień i anulacji lotów.
              </p>

              <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg not-prose border border-slate-200 my-8">
                <Users className="w-8 h-8 text-sky-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Efekt domina</h4>
                  <p className="text-slate-600">
                    Samoloty rzadko latają "tam i z powrotem". Jedna maszyna w ciągu dnia może obsługiwać trasę Warszawa-Rzym, Rzym-Londyn, Londyn-Berlin i Berlin-Warszawa. Jeśli rano złapie 30 minut opóźnienia, wieczorem może to być już 3 godziny.
                  </p>
                </div>
              </div>

              <h3>2. Gwałtowne burze</h3>
              <p>
                Lato to nie tylko słońce, to także gwałtowne burze termiczne. Samoloty mogą latać w deszczu, ale burze z piorunami to inna liga. Dla bezpieczeństwa trasy muszą być zmieniane (co wydłuża lot) lub starty są wstrzymywane do czasu przejścia frontu.
              </p>

              <h3>3. Strajki – letnia tradycja</h3>
              <p>
                Dlaczego strajki zdarzają się głównie latem? To proste – wtedy presja na linie lotnicze jest największa. Związki zawodowe pilotów, personelu pokładowego czy kontrolerów lotów wiedzą, że paraliż w lipcu jest bardziej dotkliwy (i skuteczny negocjacyjnie) niż w listopadzie.
              </p>

              <h3>Co możesz z tym zrobić?</h3>
              <p>
                Nie masz wpływu na pogodę ani strajki. Ale masz wpływ na to, co zrobisz, gdy mleko się rozleje.
              </p>
              
              <p>
                Większość pasażerów wzdycha ciężko i godzi się z losem. Tymczasem przepisy unijne (rozporządzenie WE 261/2004) mówią jasno: jeśli opóźnienie nie wynika z "siły wyższej" (jak ekstremalna pogoda), a np. z braku załogi czy usterki technicznej, należy Ci się odszkodowanie.
              </p>

              <div className="mt-12 p-8 bg-sky-50 rounded-2xl border border-sky-100 text-center not-prose">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Wakacje skrócone przez opóźnienie?</h3>
                <p className="text-slate-600 mb-8 max-w-xl mx-auto">
                  Linie lotnicze często liczą na to, że odpuścisz. Nie odpuszczaj. Sprawdź, czy należy Ci się rekompensata finansowa.
                </p>
                <Button size="lg" className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-8 py-6 h-auto text-lg">
                  <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    Uzyskaj odszkodowanie <Plane className="w-5 h-5 ml-1" />
                  </a>
                </Button>
              </div>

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