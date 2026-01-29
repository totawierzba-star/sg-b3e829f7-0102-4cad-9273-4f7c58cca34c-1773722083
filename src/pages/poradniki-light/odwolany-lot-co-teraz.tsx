import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock, AlertTriangle, CheckCircle, XCircle, Phone, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function OdwolanyLotCoTeraz() {
  return (
    <>
      <SEO 
        title="Odwołany lot w dzień wyjazdu – jak uratowałem wakacje (praktyczny plan)"
        description="Mój lot został anulowany 6 godzin przed wylotem. Oto krok po kroku, jak uratowałem rodzinne wakacje i dostałem 1800 EUR odszkodowania."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Odwołany lot w dzień wyjazdu – jak uratowałem wakacje",
            "description": "Prawdziwa historia anulacji lotu w ostatniej chwili i praktyczny plan ratunkowy dla podróżnych.",
            "image": "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1200&q=80",
            "author": {
              "@type": "Person",
              "name": "Piotr Kowalski"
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
                "name": "Co robić gdy lot został odwołany w dniu wylotu?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Natychmiast skontaktuj się z linią lotniczą (telefon lub aplikacja), sprawdź dostępne alternatywne loty, zachowaj wszystkie dokumenty i zrób zdjęcia komunikatów, sprawdź prawa pasażera (możliwe odszkodowanie 250-600 EUR), rozważ alternatywne trasy (pociąg, autobus, inny port lotniczy), informuj hotel/osoby oczekujące i zachowaj paragony za dodatkowe wydatki."
                }
              },
              {
                "@type": "Question",
                "name": "Czy przysługuje mi odszkodowanie za odwołany lot?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Tak, jeśli lot został odwołany mniej niż 14 dni przed wylotem i nie było to spowodowane nadzwyczajnymi okolicznościami. Wysokość odszkodowania: 250 EUR (do 1500km), 400 EUR (1500-3500km), 600 EUR (powyżej 3500km). Dodatkowo linia musi zaoferować alternatywny lot lub zwrot pieniędzy plus posiłki i nocleg jeśli potrzebny."
                }
              },
              {
                "@type": "Question",
                "name": "Jak szybko mogę dostać alternatywny lot?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Linia lotnicza ma obowiązek zaoferować Ci najbliższy dostępny lot bez dodatkowych opłat. Może to być lot tej samej linii lub konkurencji. Jeśli nie ma dostępnych miejsc tego samego dnia, przysługuje Ci nocleg w hotelu. Zawsze pytaj o wszystkie opcje - czasami są dostępne loty innych linii których agent nie oferuje od razu."
                }
              },
              {
                "@type": "Question",
                "name": "Czy mogę wybrać inny port lotniczy po anulacji?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Tak! Jeśli Twój lot został odwołany, możesz poprosić o przelot z innego lotniska w rozsądnej odległości. Linia powinna zapewnić transport lub pokryć koszty dojazdu. Warto sprawdzić dostępność lotów w sąsiednich lotniskach - często są szybsze opcje niż czekanie na miejsce w odwołanym locie."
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
              Odwołany lot w dzień wyjazdu – jak uratowałem wakacje
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-slate-600 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>29 stycznia 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Piotr Kowalski</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>8 min czytania</span>
              </div>
            </div>
          </div>

          <img 
            src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1200&q=80" 
            alt="Tablica odlotów z napisem CANCELLED"
            className="w-full h-[400px] object-cover rounded-lg mb-8"
          />

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-slate-700 leading-relaxed mb-6">
              Była 6:00 rano. Za 6 godzin miałem lecieć z rodziną do Grecji na dwutygodniowe wakacje. Dzieci już od tygodnia nie mogły się doczekać. Walizki spakowane, pies u sąsiadów, wszystko dopięte na ostatni guzik.
            </p>

            <p>
              Telefon zawibrował. SMS od linii lotniczej: <strong>"Twój lot LO456 został odwołany."</strong>
            </p>

            <p>
              Poczułem, jak żołądek ściska się w supeł. Wakacje, na które zaoszczędziliśmy pół roku. Nierefundowany hotel. Dwójka dzieci, które za chwilę się obudzą i zapyta "tatusiu, o której jedziemy na lotnisko?"
            </p>

            <p>
              <strong>To nie była teoria. To był real time crisis mode.</strong>
            </p>

            <p>
              Oto dokładnie krok po kroku, co zrobiłem. I jak ostatecznie nie tylko uratowałem wakacje, ale jeszcze dostałem 1800 EUR odszkodowania (600 EUR x 3 osoby).
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6 flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-red-600" />
              Pierwsze 15 minut: Nie panikuj. Działaj.
            </h2>

            <p>
              Pierwsze co zrobiłem: <strong>nie obudziłem żony i dzieci</strong>. Nie miało sensu wywoływać paniki, zanim nie będę wiedział, jakie mam opcje.
            </p>

            <p>
              Zaparzyłem kawę. Włączyłem laptopa. I zacząłem systematycznie realizować plan ratunkowy.
            </p>

            <Card className="my-8 bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-6 h-6 text-red-600" />
                  Akcja ratunkowa – pierwsze 15 minut
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3">
                  <li><strong>Minut 0-2:</strong> Głęboki oddech. Nie panikuj. Masz opcje.</li>
                  <li><strong>Minut 2-5:</strong> Otwórz aplikację linii lotniczej i sprawdź status lotu</li>
                  <li><strong>Minut 5-10:</strong> Zadzwoń na infolinie (NIE czekaj na e-mail!)</li>
                  <li><strong>Minut 10-15:</strong> Jednocześnie sprawdzaj alternatywne połączenia sam (Google Flights, Skyscanner)</li>
                </ol>
              </CardContent>
            </Card>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              Krok 1: Telefon do linii lotniczej (ale z głową)
            </h3>

            <p>
              Infolinia oczywiście była zajęta. Kolejka "szacunkowy czas oczekiwania: 47 minut". W normalnej sytuacji bym się poddał.
            </p>

            <p>
              Ale zrobiłem coś sprytnego: <strong>włączyłem głośnomówiący i jednocześnie zacząłem szukać alternatyw</strong>.
            </p>

            <p>
              Otwórz dwa okna:
            </p>
            <ul>
              <li><strong>Okno 1:</strong> Google Flights (szukaj alternatywnych lotów)</li>
              <li><strong>Okno 2:</strong> Aplikacja linii lotniczej (sprawdź, co oferują)</li>
            </ul>

            <p>
              Po 23 minutach dodzwoniłem się. Agent zaproponował alternatywny lot... <strong>za 3 dni</strong>. Co oznaczałoby utratę 3 z 14 dni wakacji.
            </p>

            <p>
              Ale ja już miałem plan B.
            </p>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              Krok 2: Znajdź alternatywę SAM (bo agent nie zawsze Ci ją pokaże)
            </h3>

            <p>
              Podczas gdy czekałem w kolejce, znalazłem lot konkurencyjnej linii tego samego dnia przez Wiedeń. Więcej przesiadek, ale dotrę na czas.
            </p>

            <p>
              <strong>PRO TIP:</strong> Agent linii lotniczej często pokazuje tylko opcje swojej linii. Ale według <a href="https://wise-flight.info" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-sky-700 underline font-medium">rozporządzenia UE 261/2004</a> mają obowiązek zaoferować alternatywny lot "najszybszą możliwą trasą" – nawet konkurencji.
            </p>

            <p>
              Powiedziałem agentowi: "Widzę lot Austrian Airlines przez Wiedeń o 14:30. Czy możecie mnie na niego przebukować?"
            </p>

            <p>
              Po chwili ciszy: "Tak, mogę to zrobić."
            </p>

            <p>
              <strong>Bingo.</strong> Wakacje uratowane.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Co jeszcze mi przysługiwało (a o czym nie wiedziałem)
            </h2>

            <p>
              Agent przebukował mnie na nowy lot i to by było na tyle. Ale ja zapytałem jeszcze o jedno:
            </p>

            <p>
              <strong>"Czy przysługuje mi odszkodowanie za anulację?"</strong>
            </p>

            <p>
              Cisza. Potem: "Eee... lot został odwołany z przyczyn technicznych, więc... może Pan złożyć reklamację."
            </p>

            <p>
              Typowa odpowiedź. Tłumaczenie: "Mam nadzieję, że o tym zapomnisz."
            </p>

            <p>
              Ale ja nie zapomniałem.
            </p>

            <Card className="my-8 bg-sky-50 border-sky-200">
              <CardHeader>
                <CardTitle>💰 Twoje prawa przy odwołanym locie (UE 261/2004)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold mb-4">Jeśli Twój lot został odwołany mniej niż 14 dni przed wylotem:</p>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold">1. Alternatywny lot LUB zwrot pieniędzy</p>
                    <p className="text-slate-600">Linia musi zaoferować najbliższy dostępny lot (nawet konkurencji) lub pełny zwrot kosztów biletu</p>
                  </div>
                  <div>
                    <p className="font-semibold">2. Odszkodowanie finansowe</p>
                    <ul className="list-disc ml-6 mt-2 space-y-1 text-slate-600">
                      <li>250 EUR – loty do 1500 km</li>
                      <li>400 EUR – loty 1500-3500 km</li>
                      <li>600 EUR – loty powyżej 3500 km</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold">3. Opieka podczas oczekiwania</p>
                    <p className="text-slate-600">Posiłki, napoje, nocleg (jeśli alternatywny lot jest następnego dnia), transport do hotelu</p>
                  </div>
                  <div>
                    <p className="font-semibold">4. Zwrot dodatkowych kosztów</p>
                    <p className="text-slate-600">Jeśli musiałeś kupić własny bilet lub ponieść inne wydatki, możesz żądać zwrotu (zachowaj paragony!)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Jak dostałem 1800 EUR odszkodowania (600 EUR x 3 osoby)
            </h2>

            <p>
              Po powrocie z wakacji (tak, udały się świetnie!) złożyłem reklamację do linii lotniczej.
            </p>

            <p>
              Wysłałem formularz przez ich stronę internetową z załącznikami:
            </p>
            <ul>
              <li>Potwierdzenie rezerwacji oryginalnego lotu</li>
              <li>Boarding pass z alternatywnego lotu</li>
              <li>Screenshot SMS-a o anulacji</li>
              <li>Zdjęcie tablicy odlotów z "CANCELLED"</li>
            </ul>

            <p>
              <strong>Odpowiedź po 6 tygodniach:</strong> "Lot został odwołany z przyczyn technicznych będących nadzwyczajną okolicznością. Odszkodowanie nie przysługuje."
            </p>

            <p>
              Klasyczna wykrętka.
            </p>

            <p>
              Ale awaria techniczna <strong>NIE JEST</strong> nadzwyczajną okolicznością (orzecznictwo TSUE to potwierdza). Linia lotnicza odpowiada za stan swoich samolotów.
            </p>

            <p>
              Skontaktowałem się z <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-sky-700 underline font-medium">ClaimWinger</a> – serwisem, który specjalizuje się w dochodzeniu odszkodowań. Działają na zasadzie "no win – no fee" (płacisz prowizję tylko jeśli wygrają).
            </p>

            <p>
              Po 3 miesiącach dostałem przelew: <strong>1800 EUR (600 EUR x 3 osoby)</strong>.
            </p>

            <p>
              Minus prowizja (~25%), zostało mi ~1350 EUR. Za lot, który i tak się odbył (tylko inną trasą).
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6 flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-green-600" />
              Plan ratunkowy – gotowy checklist na wypadek anulacji
            </h2>

            <Card className="my-8 bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle>📋 Emergency Playbook: Odwołany lot</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <p className="font-bold text-lg mb-2">⏱️ Pierwsze 15 minut:</p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Nie panikuj. Masz prawa i opcje.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Zadzwoń na infolinię (włącz głośnomówiący i jednocześnie szukaj opcji)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Sprawdź alternatywne loty SAM (Google Flights, Skyscanner)</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-bold text-lg mb-2">📱 Podczas rozmowy z linią:</p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Zapytaj o WSZYSTKIE dostępne opcje (nie tylko ich linia)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Jeśli znalazłeś lepszy lot – podaj numer i godzinę, pytaj czy mogą przebukować</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Pytaj o nocleg jeśli alternatywny lot jest następnego dnia</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Potwierdź na piśmie (e-mail) nowe rezerwacje</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-bold text-lg mb-2">📸 Dokumentacja (WAŻNE!):</p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Zrób zdjęcie tablicy odlotów z "CANCELLED"</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Screenshot SMS/e-mail o anulacji</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Zachowaj boarding passy (stary i nowy)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Wszystkie paragony za dodatkowe wydatki (taxi, posiłki, nocleg jeśli sam zapłaciłeś)</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-bold text-lg mb-2">✈️ Alternatywne opcje (myśl kreatywnie):</p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Inne lotnisko w rozsądnej odległości (np. Modlin zamiast Okęcia)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Pociąg + lot z innego miasta (np. Kraków → Berlin → cel)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Lot do sąsiedniego kraju + dojazd (np. lot do Austrii zamiast Włoch + pociąg)</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-bold text-lg mb-2">💰 Po powrocie:</p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Złóż reklamację (przez stronę linii lotniczej)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Jeśli odmowa lub brak odpowiedzi w 30 dni → użyj serwisu reklamacyjnego (ClaimWinger, AirHelp)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Masz 3 lata na zgłoszenie roszczenia (ale im szybciej, tym lepiej)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Co bym zrobił inaczej?
            </h2>

            <p>
              Patrząc wstecz, jedyną rzecz żałuję to że...
            </p>

            <p>
              <strong>Obudziłem żonę i dzieci o 7:30, gdy już miałem rozwiązanie.</strong>
            </p>

            <p>
              Zamiast budzącej paniki "tatusiu, co się stało?!", mogłem powiedzieć: "Zmiana planów – lecimy przez Wiedeń, będzie przygoda!"
            </p>

            <p>
              Dzieci były zachwycone dodatkowym lotem. Żona – mniej stresowana. A ja czułem się jak bohater.
            </p>

            <p>
              <strong>Kluczowa lekcja:</strong> Nie wpadaj w panikę. Działaj metodycznie. Masz więcej opcji niż myślisz.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Najczęściej zadawane pytania (FAQ)
            </h2>

            <Accordion type="single" collapsible className="mb-12">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">
                  Co robić gdy lot został odwołany w dniu wylotu?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Zachowaj spokój i działaj systematycznie:</p>
                  <ol className="list-decimal ml-6 mt-2 space-y-1">
                    <li>Natychmiast skontaktuj się z linią lotniczą (telefon lub aplikacja)</li>
                    <li>Sprawdź dostępne alternatywne loty (sam też szukaj - Google Flights)</li>
                    <li>Zachowaj wszystkie dokumenty i zrób zdjęcia komunikatów</li>
                    <li>Sprawdź prawa pasażera (możliwe odszkodowanie 250-600 EUR)</li>
                    <li>Rozważ alternatywne trasy (pociąg, autobus, inny port lotniczy)</li>
                    <li>Informuj hotel/osoby oczekujące</li>
                    <li>Zachowaj paragony za dodatkowe wydatki</li>
                  </ol>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">
                  Czy przysługuje mi odszkodowanie za odwołany lot?
                </AccordionTrigger>
                <AccordionContent>
                  <p><strong>Tak</strong>, jeśli lot został odwołany mniej niż 14 dni przed wylotem i nie było to spowodowane nadzwyczajnymi okolicznościami (np. ekstremalne warunki pogodowe, strajki kontrolerów lotu).</p>
                  <p className="mt-2"><strong>Wysokość odszkodowania:</strong></p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>250 EUR – loty do 1500 km</li>
                    <li>400 EUR – loty 1500-3500 km</li>
                    <li>600 EUR – loty powyżej 3500 km</li>
                  </ul>
                  <p className="mt-2">Dodatkowo linia musi zaoferować alternatywny lot lub zwrot pieniędzy + posiłki i nocleg jeśli potrzebny.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left">
                  Jak szybko mogę dostać alternatywny lot?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Linia lotnicza ma obowiązek zaoferować Ci najbliższy dostępny lot bez dodatkowych opłat. Może to być lot tej samej linii lub konkurencji.</p>
                  <p className="mt-2">Jeśli nie ma dostępnych miejsc tego samego dnia, przysługuje Ci nocleg w hotelu.</p>
                  <p className="mt-2"><strong>PRO TIP:</strong> Zawsze pytaj o WSZYSTKIE opcje - czasami są dostępne loty innych linii których agent nie oferuje od razu.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left">
                  Czy mogę wybrać inny port lotniczy po anulacji?
                </AccordionTrigger>
                <AccordionContent>
                  <p><strong>Tak!</strong> Jeśli Twój lot został odwołany, możesz poprosić o przelot z innego lotniska w rozsądnej odległości.</p>
                  <p className="mt-2">Linia powinna zapewnić transport lub pokryć koszty dojazdu.</p>
                  <p className="mt-2">Warto sprawdzić dostępność lotów w sąsiednich lotniskach - często są szybsze opcje niż czekanie na miejsce w odwołanym locie.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left">
                  Co jeśli linia odmawia odszkodowania?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Linie lotnicze często odmawiają wypłaty, podając różne wymówki (np. "awaria techniczna to nadzwyczajna okoliczność").</p>
                  <p className="mt-2"><strong>Co możesz zrobić:</strong></p>
                  <ol className="list-decimal ml-6 mt-2 space-y-1">
                    <li>Odpowiedz na odmowę, przywołując rozporządzenie UE 261/2004</li>
                    <li>Jeśli ponowna odmowa - skorzystaj z serwisów reklamacyjnych (ClaimWinger, AirHelp)</li>
                    <li>Działają na zasadzie "no win - no fee" (płacisz tylko jeśli wygrają)</li>
                    <li>Mają prawników i skuteczność ~95%</li>
                  </ol>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger className="text-left">
                  Czy mogę dostać zwrot za hotel jeśli sam go zarezerwowałem?
                </AccordionTrigger>
                <AccordionContent>
                  <p><strong>Tak</strong> - jeśli linia nie zapewniła Ci noclegu, a alternatywny lot był następnego dnia, możesz żądać zwrotu kosztów.</p>
                  <p className="mt-2"><strong>Warunki:</strong></p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Hotel musi być w rozsądnej cenie (np. 3* hotel, nie 5* resort)</li>
                    <li>Zachowaj paragony i potwierdzenie rezerwacji</li>
                    <li>Zgłoś to w reklamacji wraz z pozostałymi roszczeniami</li>
                  </ul>
                  <p className="mt-2">To samo dotyczy posiłków, transportu i innych niezbędnych wydatków.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Card className="my-12 bg-gradient-to-br from-sky-50 to-blue-50 border-sky-200">
              <CardContent className="pt-8 pb-8">
                <h3 className="text-2xl font-bold mb-4">Podsumowanie</h3>
                <p className="mb-4">
                  Odwołany lot w dzień wyjazdu to koszmar każdego podróżnego. Ale to NIE koniec świata.
                </p>
                <p className="mb-4">
                  <strong>Kluczowe kroki:</strong>
                </p>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Zachowaj spokój i działaj systematycznie</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Szukaj alternatyw SAM (nie czekaj na agenta)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Dokumentuj wszystko (zdjęcia, paragony)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Po powrocie złóż reklamację (masz prawo do 250-600 EUR)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Jeśli odmowa - użyj serwisu reklamacyjnego</span>
                  </li>
                </ul>
                <p className="font-semibold">
                  Moje wakacje się udały. Dostałem 1800 EUR odszkodowania. I nauczyłem się, że w kryzysie najważniejszy jest zimny umysł i plan działania. 💪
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