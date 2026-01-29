import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock, AlertTriangle, ThumbsDown, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function NajgorszePrzesiadkiEuropa() {
  return (
    <>
      <SEO 
        title="Najgorsze lotniska przesiadkowe w Europie 2026 – których unikać?"
        description="Ranking najbardziej problematycznych lotnisk do przesiadek w Europie. Heathrow, CDG, Frankfurt – zobacz realne opinie podróżnych i dowiedz się, jak minimalizować ryzyko."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Najgorsze lotniska przesiadkowe w Europie – których unikać?",
            "description": "Ranking najbardziej problematycznych lotnisk do przesiadek w Europie. Heathrow, CDG, Frankfurt – zobacz realne opinie podróżnych i dowiedz się, jak minimalizować ryzyko.",
            "image": "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=1200&q=80",
            "author": {
              "@type": "Organization",
              "name": "FlyStories.info"
            },
            "publisher": {
              "@type": "Organization",
              "name": "FlyStories.info",
              "logo": {
                "@type": "ImageObject",
                "url": "https://flystories.info/og-image.png"
              }
            },
            "datePublished": "2026-01-29",
            "dateModified": "2026-01-29"
          })
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Ile czasu potrzebuję na przesiadkę w Heathrow?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Minimum 2,5-3 godziny, szczególnie jeśli zmieniasz terminal. Heathrow ma 5 terminali, a przejście między nimi może zająć nawet 45 minut. Jeśli lecisz z non-Schengen do Schengen (lub odwrotnie), dolicz czas na kontrolę paszportową i bezpieczeństwa."
                }
              },
              {
                "@type": "Question",
                "name": "Czy Charles de Gaulle jest naprawdę tak problematyczne?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Tak. CDG regularnie zajmuje czołowe miejsca w rankingach 'najgorszych lotnisk do przesiadek'. Problemy to: skomplikowana struktura (7 terminali połączonych autobusami i kolejką), częste opóźnienia, długie kolejki do kontroli, słaba komunikacja personelu i wysokie ryzyko missed connection."
                }
              },
              {
                "@type": "Question",
                "name": "Co zrobić gdy nie zdążę na połączenie przesiadkowe?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Natychmiast udaj się do transfer desk linii lotniczej. Masz prawo do rebookingu na najbliższy dostępny lot bez dodatkowych opłat. Jeśli opóźnienie przekracza 3 godziny (loty do 1500km), 4 godziny (1500-3500km) lub 5 godzin (3500km+), przysługuje Ci odszkodowanie 250-600 EUR według rozporządzenia UE 261/2004."
                }
              },
              {
                "@type": "Question",
                "name": "Jak uniknąć problemów z przesiadką?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Złote zasady: 1) Zostaw minimum 2-3 godziny buforu (w problematycznych lotniskach nawet 3-4h), 2) Unikaj pierwszych i ostatnich lotów dnia, 3) Sprawdź czy loty są w tym samym terminalu, 4) Wybieraj loty tej samej linii lub w ramach aliansu, 5) Rezerwuj w jednej rezerwacji (linia odpowiada za cały łańcuch), 6) Miej plan B (sprawdź alternatywne loty)."
                }
              }
            ]
          })
        }}
      />
      
      <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-blue-50">
        <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <nav className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-blue-700 bg-clip-text text-transparent">
                FlyStories
              </Link>
              <div className="flex items-center gap-6">
                <Link href="/historie" className="text-slate-700 hover:text-sky-600 transition-colors">Historie</Link>
                <Link href="/poradniki-light" className="text-sky-600 font-medium">Poradniki</Link>
                <Link href="/o-nas" className="text-slate-700 hover:text-sky-600 transition-colors">O nas</Link>
              </div>
            </div>
          </nav>
        </header>

        <article className="container mx-auto px-4 py-12 max-w-4xl">
          <Link href="/poradniki-light">
            <Button variant="ghost" className="mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Powrót do poradników
            </Button>
          </Link>

          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Najgorsze lotniska przesiadkowe w Europie – których unikać?
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-slate-600 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>29 stycznia 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Redakcja FlyStories</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>9 min czytania</span>
              </div>
            </div>
          </div>

          <img 
            src="https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=1200&q=80" 
            alt="Tłok na lotnisku przesiadkowym"
            className="w-full h-[400px] object-cover rounded-lg mb-8"
          />

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-slate-700 leading-relaxed mb-6">
              Planując podróż z przesiadką, często kierujemy się ceną biletu lub czasem lotu. Ale jest jeden czynnik, który może zmienić komfortową podróż w koszmar: <strong>lotnisko przesiadkowe</strong>.
            </p>

            <p>
              Niektóre lotniska są tak problematyczne, że doświadczeni podróżni celowo wybierają droższe bilety, byle tylko ich uniknąć. Dlaczego? Skomplikowana struktura, częste opóźnienia, chaos organizacyjny i wysokie ryzyko missed connection.
            </p>

            <p>
              Zebraliśmy ranking najbardziej problematycznych lotnisk do przesiadek w Europie – na podstawie opinii tysięcy podróżnych, statystyk opóźnień i naszych własnych doświadczeń.
            </p>

            <Card className="my-8 bg-amber-50 border-amber-200">
              <CardContent className="pt-6">
                <p className="font-semibold mb-2">⚠️ Ważne:</p>
                <p>
                  Ten ranking nie oznacza, że musisz całkowicie unikać tych lotnisk. Ale jeśli masz wybór – wiedz, na co się piszesz. A jeśli nie masz wyboru – przygotuj się odpowiednio (czytaj dalej po konkretne porady).
                </p>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mt-12 mb-6 flex items-center gap-3">
              <ThumbsDown className="w-8 h-8 text-red-600" />
              🥇 #1 Paris Charles de Gaulle (CDG) – labirynt chaosu
            </h2>

            <div className="flex gap-3 mb-4">
              <Badge variant="destructive">Bardzo trudne</Badge>
              <Badge variant="outline">Missed connection risk: HIGH</Badge>
            </div>

            <p>
              <strong>Dlaczego jest problematyczne:</strong>
            </p>
            <ul>
              <li><strong>7 terminali</strong> połączonych autobusami, kolejką CDGVAL i... pieszo (w niektórych przypadkach)</li>
              <li>Przejście między terminalami może zająć <strong>45-60 minut</strong></li>
              <li>Częste opóźnienia i anulacje (szczególnie w szczycie sezonu)</li>
              <li>Słaba komunikacja – oznaczenia są mylące, personel często nie mówi po angielsku</li>
              <li>Długie kolejki do kontroli bezpieczeństwa</li>
            </ul>

            <p>
              <strong>Realne doświadczenie podróżnego:</strong>
            </p>
            <blockquote className="border-l-4 border-sky-600 pl-4 italic my-6">
              "Miałem 2 godziny na przesiadkę z terminala 2E do 2F. Wydawało się bezpiecznie. Ale kolejka CDGVAL nie przyjechała przez 20 minut. Potem kontrola bezpieczeństwa – 30 minut. Biegłem do bramki jak szalony. Nie zdążyłem." – Tomasz, 32 lata
            </blockquote>

            <p>
              <strong>Minimalna rekomendowana przesiadka:</strong> <span className="font-bold text-red-600">3-4 godziny</span> (jeśli zmiana terminalu), 2,5 godziny (ten sam terminal)
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              🥈 #2 London Heathrow (LHR) – gigant z bolączkami
            </h2>

            <div className="flex gap-3 mb-4">
              <Badge variant="destructive">Trudne</Badge>
              <Badge variant="outline">Missed connection risk: HIGH</Badge>
            </div>

            <p>
              Heathrow to jedno z najbardziej ruchliwych lotnisk na świecie. I to właśnie jest problem.
            </p>

            <p>
              <strong>Dlaczego jest problematyczne:</strong>
            </p>
            <ul>
              <li><strong>5 terminali</strong> – niektóre bardzo daleko od siebie</li>
              <li>Przejście między T2/T3 a T4/T5 wymaga autobusu lub metra (25-40 minut)</li>
              <li>Kontrole paszportowe mogą zająć <strong>1-1,5 godziny</strong> w szczycie</li>
              <li>Częste opóźnienia ze względu na przeciążenie</li>
              <li>Skomplikowane zasady przesiadek między lotami UK/non-UK</li>
            </ul>

            <p>
              <strong>Realne doświadczenie:</strong>
            </p>
            <blockquote className="border-l-4 border-sky-600 pl-4 italic my-6">
              "Lot z Polski do USA przez Londyn. Przesiadka 2 godziny – wydawało się OK. Ale kontrola paszportowa zajęła 1,5 godziny. Zostało mi 15 minut na dotarcie do bramki w innym terminalu. Oczywiście nie zdążyłem." – Kasia, 28 lat
            </blockquote>

            <p>
              <strong>Minimalna rekomendowana przesiadka:</strong> <span className="font-bold text-red-600">2,5-3 godziny</span> (zmiana terminalu), 2 godziny (ten sam terminal)
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              🥉 #3 Frankfurt Airport (FRA) – maszyna która się zacina
            </h2>

            <div className="flex gap-3 mb-4">
              <Badge className="bg-orange-500">Średnio trudne</Badge>
              <Badge variant="outline">Missed connection risk: MEDIUM-HIGH</Badge>
            </div>

            <p>
              Frankfurt to hub Lufthansy i jedno z największych lotnisk w Europie. W teorii dobrze zorganizowane. W praktyce... bywa różnie.
            </p>

            <p>
              <strong>Dlaczego jest problematyczne:</strong>
            </p>
            <ul>
              <li><strong>2 terminale</strong> połączone kolejką SkyLine (7 minut)</li>
              <li>Ogromne rozmiary – przejście przez terminal może zająć 20-30 minut</li>
              <li>Częste opóźnienia Lufthansy (szczególnie latem)</li>
              <li>Kontrole bezpieczeństwa dla lotów non-Schengen – kolejki 30-45 minut</li>
              <li>W szczycie sezonu lotnisko jest przeciążone</li>
            </ul>

            <p>
              <strong>Plus:</strong> Jeśli lecisz Lufthansą z lotów połączonych w jednej rezerwacji, linia dość sprawnie obsługuje missed connections i rebooking.
            </p>

            <p>
              <strong>Minimalna rekomendowana przesiadka:</strong> <span className="font-bold text-orange-600">2 godziny</span> (Schengen), 2,5 godziny (non-Schengen)
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              #4 Amsterdam Schiphol (AMS) – od perły do problemu
            </h2>

            <div className="flex gap-3 mb-4">
              <Badge className="bg-orange-500">Średnio trudne</Badge>
              <Badge variant="outline">Missed connection risk: MEDIUM</Badge>
            </div>

            <p>
              Kiedyś Schiphol było wzorem efektywności. W ostatnich latach – nie jest już tak różowo.
            </p>

            <p>
              <strong>Dlaczego jest problematyczne:</strong>
            </p>
            <ul>
              <li>Problemy kadrowe (braki personelu bezpieczeństwa)</li>
              <li>Długie kolejki do kontroli – nawet 1-2 godziny w szczycie</li>
              <li>Częste anulacje i opóźnienia (szczególnie w 2023-2025)</li>
              <li>Przypadki masowych opóźnień jak <a href="https://rekompensatalot.info/paraliz-lotniska-amsterdam" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-sky-700 underline font-medium">paraliż lotniska Amsterdam</a></li>
            </ul>

            <p>
              <strong>Plus:</strong> Jeden terminal, przejrzysta struktura – jeśli kolejki są krótkie, przesiadka jest sprawna.
            </p>

            <p>
              <strong>Minimalna rekomendowana przesiadka:</strong> <span className="font-bold text-orange-600">2 godziny</span> (w sezonie: 2,5-3 godziny)
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              #5 Barcelona El Prat (BCN) – niespodzianka dla nieświadomych
            </h2>

            <div className="flex gap-3 mb-4">
              <Badge className="bg-yellow-500 text-slate-900">Umiarkowanie trudne</Badge>
              <Badge variant="outline">Missed connection risk: MEDIUM</Badge>
            </div>

            <p>
              Barcelona to popularny cel turystyczny, ale jako lotnisko przesiadkowe? Nie jest idealne.
            </p>

            <p>
              <strong>Dlaczego jest problematyczne:</strong>
            </p>
            <ul>
              <li><strong>2 terminale (T1 i T2)</strong> – połączone autobusem (15-20 minut)</li>
              <li>Jeśli masz przesiadkę między T1 a T2, musisz ponownie przejść kontrolę bezpieczeństwa</li>
              <li>Częste opóźnienia tanich linii (Vueling, Ryanair)</li>
              <li>Latem lotnisko jest przeciążone turystami</li>
            </ul>

            <p>
              <strong>Minimalna rekomendowana przesiadka:</strong> <span className="font-bold text-yellow-600">2 godziny</span> (ten sam terminal), <span className="font-bold text-orange-600">3 godziny</span> (zmiana terminalu)
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6 flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-sky-600" />
              Jak minimalizować ryzyko missed connection?
            </h2>

            <Card className="my-8 bg-sky-50 border-sky-200">
              <CardHeader>
                <CardTitle>🛡️ Złote zasady bezpiecznej przesiadki</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3">
                  <li><strong>1. Zostaw bufor czasu</strong> – minimum 2-3 godziny w problematycznych lotniskach (3-4h w CDG)</li>
                  <li><strong>2. Unikaj pierwszych i ostatnich lotów dnia</strong> – jeśli pierwszy lot się opóźni, nie będzie alternatyw</li>
                  <li><strong>3. Sprawdź terminale</strong> – loty w tym samym terminalu = mniejsze ryzyko</li>
                  <li><strong>4. Ta sama linia lub alians</strong> – lepsza koordynacja i pomoc przy missed connection</li>
                  <li><strong>5. Jedna rezerwacja</strong> – linia odpowiada za cały łańcuch, rebooking bez dodatkowych opłat</li>
                  <li><strong>6. Miej plan B</strong> – sprawdź alternatywne loty na wypadek problemów</li>
                  <li><strong>7. Śledź status lotu</strong> – aplikacja linii lotniczej lub FlightRadar</li>
                  <li><strong>8. Przygotuj się mentalnie</strong> – w problematycznych lotniskach zawsze może być chaos</li>
                </ol>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Co zrobić, gdy nie zdążysz na połączenie?
            </h2>

            <p>
              Jeśli jednak zdarzy się najgorsze i nie zdążysz na lot przesiadkowy:
            </p>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              Krok 1: Natychmiast idź do transfer desk
            </h3>
            <p>
              Nie próbuj załatwiać tego telefonicznie czy online. Idź bezpośrednio do transfer desk lub rebooking counter linii lotniczej. Oni mają dostęp do systemu rezerwacji i mogą Cię przebukować na następny lot.
            </p>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              Krok 2: Poznaj swoje prawa
            </h3>
            <p>
              Jeśli loty były w jednej rezerwacji, linia ma obowiązek:
            </p>
            <ul>
              <li>Przebukować Cię na następny dostępny lot (bez dodatkowych opłat)</li>
              <li>Zapewnić posiłki i napoje podczas oczekiwania</li>
              <li>Zapewnić nocleg, jeśli lot jest dopiero następnego dnia</li>
            </ul>

            <p>
              Dowiedz się więcej o <a href="https://wise-flight.info" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-sky-700 underline font-medium">prawach pasażera przy missed connection</a>.
            </p>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              Krok 3: Dokumentuj wszystko
            </h3>
            <p>
              Rób zdjęcia:
            </p>
            <ul>
              <li>Tablicy odlotów (dowód opóźnienia)</li>
              <li>Boarding pass'ów</li>
              <li>Potwierdzenia rebookingu</li>
              <li>Paragonów za wydatki (jeśli musisz coś kupić)</li>
            </ul>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              Krok 4: Złóż reklamację i ubiegaj się o odszkodowanie
            </h3>
            <p>
              Jeśli dotarłeś do celu z opóźnieniem przekraczającym 3 godziny (loty do 1500km), 4 godziny (1500-3500km) lub 5 godzin (3500km+), możesz mieć prawo do odszkodowania 250-600 EUR.
            </p>

            <p>
              Jeśli linia odmówi lub zwleka z wypłatą, możesz skorzystać z pomocy serwisów takich jak <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-sky-700 underline font-medium">ClaimWinger</a>, które specjalizują się w dochodzeniu odszkodowań (działa na zasadzie "no win – no fee").
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Najczęściej zadawane pytania (FAQ)
            </h2>

            <Accordion type="single" collapsible className="mb-12">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">
                  Ile czasu potrzebuję na przesiadkę w Heathrow?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Minimum 2,5-3 godziny, szczególnie jeśli zmieniasz terminal. Heathrow ma 5 terminali, a przejście między nimi może zająć nawet 45 minut. Jeśli lecisz z non-Schengen do Schengen (lub odwrotnie), dolicz czas na kontrolę paszportową i bezpieczeństwa.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">
                  Czy Charles de Gaulle jest naprawdę tak problematyczne?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Tak. CDG regularnie zajmuje czołowe miejsca w rankingach "najgorszych lotnisk do przesiadek". Problemy to: skomplikowana struktura (7 terminali połączonych autobusami i kolejką), częste opóźnienia, długie kolejki do kontroli, słaba komunikacja personelu i wysokie ryzyko missed connection.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left">
                  Co zrobić gdy nie zdążę na połączenie przesiadkowe?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Natychmiast udaj się do transfer desk linii lotniczej. Masz prawo do rebookingu na najbliższy dostępny lot bez dodatkowych opłat. Jeśli opóźnienie przekracza 3 godziny (loty do 1500km), 4 godziny (1500-3500km) lub 5 godzin (3500km+), przysługuje Ci odszkodowanie 250-600 EUR według rozporządzenia UE 261/2004.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left">
                  Jak uniknąć problemów z przesiadką?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Złote zasady:</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Zostaw minimum 2-3 godziny buforu (w problematycznych lotniskach nawet 3-4h)</li>
                    <li>Unikaj pierwszych i ostatnich lotów dnia</li>
                    <li>Sprawdź czy loty są w tym samym terminalu</li>
                    <li>Wybieraj loty tej samej linii lub w ramach aliansu</li>
                    <li>Rezerwuj w jednej rezerwacji (linia odpowiada za cały łańcuch)</li>
                    <li>Miej plan B (sprawdź alternatywne loty)</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left">
                  Czy linia lotnicza musi mnie przebukować jeśli nie zdążę na przesiadkę?
                </AccordionTrigger>
                <AccordionContent>
                  <p><strong>Tak – ale tylko jeśli loty były w jednej rezerwacji.</strong> Wtedy linia odpowiada za cały łańcuch połączeń i musi Cię przebukować na następny dostępny lot bez dodatkowych opłat. Jeśli kupiłeś bilety osobno (dwie oddzielne rezerwacje), technicznie linia nie ma obowiązku pomocy – dlatego zawsze rezerwuj przesiadki w jednym bilecie.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger className="text-left">
                  Które europejskie lotniska są NAJLEPSZE do przesiadek?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Najlepsze lotniska przesiadkowe w Europie (opinie podróżnych 2025-2026):</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li><strong>Munich (MUC)</strong> – kompaktowe, sprawne, przyjazne</li>
                    <li><strong>Zurich (ZRH)</strong> – szwajcarska precyzja, czyste, punktualne</li>
                    <li><strong>Copenhagen (CPH)</strong> – małe, ale efektywne</li>
                    <li><strong>Vienna (VIE)</strong> – dobrze zorganizowane, szybkie kontrole</li>
                    <li><strong>Helsinki (HEL)</strong> – nowoczesne, kompaktowe, rzadkie opóźnienia</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Card className="my-12 bg-gradient-to-br from-sky-50 to-blue-50 border-sky-200">
              <CardContent className="pt-8 pb-8">
                <h3 className="text-2xl font-bold mb-4">Podsumowanie</h3>
                <p className="mb-4">
                  Wybór lotniska przesiadkowego to nie tylko kwestia ceny biletu. To decyzja, która może zmienić Twoją podróż w przyjemność lub koszmar.
                </p>
                <p className="mb-4">
                  <strong>Najgorsze lotniska:</strong> Paris CDG, London Heathrow, Frankfurt – unikaj jeśli możesz, zostaw duży bufor jeśli musisz.
                </p>
                <p className="mb-4">
                  <strong>Najlepsze lotniska:</strong> Munich, Zurich, Copenhagen – sprawne, przyjazne, rzadkie problemy.
                </p>
                <p className="font-semibold">
                  I pamiętaj: jeśli nie zdążysz na przesiadkę z winy linii lotniczej, masz prawa. Nie rezygnuj z odszkodowania.
                </p>
              </CardContent>
            </Card>
          </div>
        </article>

        <footer className="bg-slate-900 text-slate-300 py-8 mt-16">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm">© {new Date().getFullYear()} FlyStories.info. Wszystkie prawa zastrzeżone.</p>
          </div>
        </footer>
      </div>
    </>
  );
}