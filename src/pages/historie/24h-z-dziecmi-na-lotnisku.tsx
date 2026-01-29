import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock, Baby, Heart, Coffee } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function DzieciNaLotniskuHistoria() {
  return (
    <>
      <SEO 
        title="Jak przetrwać 24 godziny na lotnisku z małymi dziećmi? Prawdziwa historia mamy"
        description="Opóźniony lot, zamknięte hotele i dwójka zmęczonych dzieci. Historia mamy, która spędziła 24h na lotnisku w Paryżu – i praktyczne porady survival'owe dla rodziców."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Jak przetrwałam 24 godziny na lotnisku z dwójką małych dzieci",
            "description": "Opóźniony lot, zamknięte hotele i dwójka zmęczonych dzieci. Historia mamy, która spędziła 24h na lotnisku w Paryżu – i praktyczne porady survival'owe dla rodziców.",
            "image": "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1200&q=80",
            "author": {
              "@type": "Person",
              "name": "Magda Kowalczyk"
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
                "name": "Czy linia lotnicza musi zapewnić nocleg rodzinie z dziećmi przy opóźnieniu?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Tak. Zgodnie z rozporządzeniem UE 261/2004, jeśli lot jest opóźniony o ponad 5 godzin lub anulowany, linia lotnicza ma obowiązek zapewnić: nocleg w hotelu, transport hotel-lotnisko-hotel, oraz posiłki i napoje. To dotyczy również rodzin z dziećmi – często mogą dostać pokój rodzinny lub dodatkowe wsparcie."
                }
              },
              {
                "@type": "Question",
                "name": "Co zabrać w bagażu podręcznym podróżując z małymi dziećmi?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Essentials na opóźnienie: pieluszki (dużo więcej niż na sam lot), mokre chusteczki, zmiana ubrań dla dziecka, ulubiona zabawka/książka, przekąski nie wymagające lodówki (krakersy, suszone owoce), butelka/kubek niekapek, powerbank + ładowarka, tablet z bajkami offline, leki (Nurofen, Apap), kocyk/chusta."
                }
              },
              {
                "@type": "Question",
                "name": "Gdzie na lotnisku znaleźć przestrzeń dla dzieci?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Większość dużych lotnisk europejskich ma: dedykowane place zabaw (Family Zones), pokoje matki i dziecka z przewijakiem, strefy cichsze z leżankami, niektóre mają nawet mini-kina dla dzieci. Sprawdź mapę lotniska online lub zapytaj w punkcie informacyjnym."
                }
              },
              {
                "@type": "Question",
                "name": "Czy mogę dostać odszkodowanie za opóźniony lot podróżując z dziećmi?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Tak. Odszkodowanie przysługuje każdemu pasażerowi, niezależnie od wieku. Dziecko z własnym miejscem = pełne odszkodowanie (250-600 EUR w zależności od dystansu). Oznacza to, że rodzina 2+2 może otrzymać nawet 2400 EUR rekompensaty za jeden opóźniony lot. Dziecko poniżej 2 lat (infant na kolanach) też może mieć prawo do odszkodowania, zależy od linii i taryfy."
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
                <Link href="/historie" className="text-sky-600 font-medium">Historie</Link>
                <Link href="/poradniki-light" className="text-slate-700 hover:text-sky-600 transition-colors">Poradniki</Link>
                <Link href="/o-nas" className="text-slate-700 hover:text-sky-600 transition-colors">O nas</Link>
              </div>
            </div>
          </nav>
        </header>

        <article className="container mx-auto px-4 py-12 max-w-4xl">
          <Link href="/historie">
            <Button variant="ghost" className="mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Powrót do historii
            </Button>
          </Link>

          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Jak przetrwałam 24 godziny na lotnisku z dwójką małych dzieci
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-slate-600 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>29 stycznia 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Magda Kowalczyk</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>10 min czytania</span>
              </div>
            </div>
          </div>

          <img 
            src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1200&q=80" 
            alt="Rodzina z dziećmi na lotnisku"
            className="w-full h-[400px] object-cover rounded-lg mb-8"
          />

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-slate-700 leading-relaxed mb-6 italic">
              "Mamusiu, kiedy polecimy?" – To pytanie usłyszałam około 47 razy w ciągu tych 24 godzin. I za każdym razem nie miałam odpowiedzi.
            </p>

            <p>
              Nazywam się Magda, mam 34 lata i dwójkę dzieci: Zosię (5 lat) i Jasia (2,5 roku). Zawsze uważałam się za matkę dobrze zorganizowaną. Listy packing'owe, przemyślane przekąski, tablet z bajkami offline. Byłam gotowa na wszystko.
            </p>

            <p>
              <strong>Prawie wszystko.</strong>
            </p>

            <p>
              Bo nie byłam gotowa na to, że nasz powrotny lot z Paryża do Warszawy zostanie odwołany w ostatniej chwili. I że spędzimy następne 24 godziny na lotnisku Charles de Gaulle – jednym z najbardziej chaotycznych w Europie.
            </p>

            <p>
              To jest historia o tym, jak przetrwaliśmy. I co zrobiłabym inaczej, gdybym mogła cofnąć czas.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6 flex items-center gap-3">
              <Baby className="w-8 h-8 text-sky-600" />
              Godzina 14:00 – "Proszę pasażerów o kontakt z linią lotniczą"
            </h2>

            <p>
              Stoimy w kolejce do bramki. Jaś trzyma mnie za rękę, Zosia niesie swój różowy plecaczek z jednorożcem. Jesteśmy zmęczeni po trzech dniach w Disneyland'zie, ale szczęśliwi. Za 2 godziny będziemy w domu.
            </p>

            <p>
              I nagle na tablicy pojawia się:
            </p>

            <Card className="my-6 bg-red-50 border-red-200">
              <CardContent className="pt-6 text-center">
                <p className="text-2xl font-bold text-red-600">CANCELLED</p>
                <p className="text-slate-600 mt-2">Please contact airline representative</p>
              </CardContent>
            </Card>

            <p>
              Czuję, jak żołądek podchodzi mi do gardła. To nie może się dziać naprawdę.
            </p>

            <p>
              Podchodzę do pracownika linii lotniczej. Tłumaczy coś o problemach technicznych, o alternate flight'ach, o procedurach. Nie rozumiem połowy. Zosia zaczyna płakać, bo czuje moją nerwowość.
            </p>

            <p>
              <em>"Najbliższy dostępny lot... jutro rano o 8:00."</em>
            </p>

            <p>
              Jutro. 18 godzin od teraz.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Godzina 14:30 – Walka o voucher hotelowy
            </h2>

            <p>
              Kolejka do biura obsługi pasażerów ciągnie się przez pół terminala. Dzieci są niespokojne. Jaś chce jeść. Zosia chce do toalety. Ja chcę się rozpłakać, ale muszę być strong mom.
            </p>

            <p>
              Po 45 minutach docieramy do okienka. Pracowniczka niezbyt chętnie informuje, że:
            </p>
            <ul>
              <li>"Voucher hotelowy przysługuje, ale wszystkie hotele partnerskiepartnerskie są zajęte"</li>
              <li>"Mogą Państwo sami znaleźć hotel i złożyć wniosek o zwrot kosztów"</li>
              <li>"Voucher na posiłki – 15 euro na osobę"</li>
            </ul>

            <p>
              Próbuję znaleźć hotel. Wszystkie w okolicy lotniska są albo pełne, albo za 300 euro za noc. Z dwójką dzieci. W obcym mieście. Bez znajomości francuskiego.
            </p>

            <p>
              Podejmuję decyzję: zostajemy na lotnisku.
            </p>

            <Card className="my-8 bg-amber-50 border-amber-200">
              <CardContent className="pt-6">
                <p className="font-semibold mb-3">💡 Co zrobiłabym inaczej:</p>
                <p>
                  Natychmiast zadzwoniłabym na infolinię linii lotniczej i <strong>nagrałabym rozmowę</strong>. Upewniłabym się, że mam pisemne potwierdzenie odmowy zapewnienia noclegu. To kluczowy dowód przy składaniu reklamacji. Później dowiedziałam się, że <a href="https://wise-flight.info" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-sky-700 underline font-medium">przysługują nam prawa pasażera</a>, w tym odszkodowanie i zwrot kosztów.
                </p>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mt-12 mb-6 flex items-center gap-3">
              <Coffee className="w-8 h-8 text-sky-600" />
              Godzina 16:00 – Znajdowanie "bazy"
            </h2>

            <p>
              Charles de Gaulle to labirynt. Terminal 2F, gdzie tkwimy, jest ogromny i... niewygodny. Ale zaczynam analizować sytuację jak general planujący kampanię.
            </p>

            <p>
              <strong>Cel 1: Znaleźć przestrzeń dla dzieci</strong>
            </p>

            <p>
              Odkrywam małą strefę wypoczynkową z miękkim dywanem i kilkoma poduszkami. To będzie nasza "baza". Zajmuję strategiczny kąt – przy gniazdku elektrycznym (chwała za powerbank, ale lepiej mieć backup) i z widokiem na samoloty.
            </p>

            <p>
              Zosia jest zachwycona. "Mamusiu, to jak kemping!"
            </p>

            <p>
              <em>Tak, skarbie. Kemping za 4000 zł. Super sprawa.</em>
            </p>

            <p>
              <strong>Cel 2: Zbadać teren pod kątem zasobów</strong>
            </p>

            <p>
              Najbliższa toaleta: 100 metrów w lewo (z przewijakiem!)
            </p>
            <p>
              Najbliższa apteka: terminal 2E (20 minut spacerem – za daleko)
            </p>
            <p>
              Najbliższa restauracja z wyposażeniem dla dzieci: Paul Boulangerie (voucher działa!)
            </p>
            <p>
              Najbliższy punkt informacyjny: obsługuje do 22:00
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Godzina 18:00 – Kolacja i pierwsze łzy
            </h2>

            <p>
              Idziemy do Paul Boulangerie. Voucher pokrywa podstawowy posiłek – kanapki, soki, croissanty. Dzieci jedzą z apetytem. Ja staram się nie myśleć o tym, że to dopiero początek.
            </p>

            <p>
              Jaś rozsypuje sok na siebie. Oczywiście. Zmieniam mu koszulkę – dobrze, że mam zapasową w bagażu podręcznym. Ale to była ostatnia czysta. <em>Mental note: następnym razem pakuję dwie.</em>
            </p>

            <p>
              Zosia zaczyna płakać. Jest zmęczona, chce do domu, chce swojego łóżka. Próbuję ją pocieszyć, ale sama jestem na krawędzi.
            </p>

            <p>
              <em>"Zobacz, Zosienko, te samoloty! Policzmy, ile ich odleci zanim skończymy jeść!"</em>
            </p>

            <p>
              To działa. Przez 15 minut.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Godzina 20:00 – Rutyna wieczorna w warunkach ekstremalnych
            </h2>

            <p>
              W domu o tej porze byłaby kąpiel, bajka, spanie. Tu? Toaleta lotniskowa, mokre chusteczki jako substytut kąpieli i tablet z bajką Frozen.
            </p>

            <p>
              Rozkładam kocyk na podłodze naszej "bazy". Zosia kładzie głowę na moich kolanach. Jaś przytula swojego misia. Puszczam bajkę ze ściszonym dźwiękiem.
            </p>

            <p>
              Przez pierwsze 20 minut jest spokój. Potem Jaś zaczyna wiercić się. Zosia mówi, że podłoga jest twarda. Inna para podróżnych rzuca nam współczujące spojrzenia.
            </p>

            <p>
              O 21:30 Jaś w końcu zasypia. Zosia walczy jeszcze godzinę, ale około 22:45 również odpływa.
            </p>

            <p>
              Ja siedzę, oparty plecami o ścianę, z dwójką śpiących dzieci na sobie. Nogi mi drętwieją. Ale nie śmiem się ruszyć.
            </p>

            <Card className="my-8 bg-sky-50 border-sky-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-6 h-6 text-sky-600" />
                  Moment refleksji
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="italic">
                  To dziwne, ale w tamtym momencie – patrząc na ich spokojne buzie – poczułam coś w rodzaju dumy. Mogliśmy być w domu, w łóżkach. Ale nie jesteśmy. I mimo to dajemy radę. To właśnie jest rodzicielstwo – improwizacja w ekstremalnych warunkach.
                </p>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Godzina 02:00 – Najdłuższa noc w moim życiu
            </h2>

            <p>
              Lotnisko nocą to surrealistyczne doświadczenie. Większość sklepów i restauracji jest zamknięta. Zostają tylko automaty z kawą, ochrona i garstka zmęczonych pasażerów.
            </p>

            <p>
              Jaś budzi się płacząc. Zmieniam mu pieluchę (zostały mi dwie – odmawiam myślenia co będzie, jeśli nie wystarczą). Daję mu wodę. Kołyszę. Po pół godzinie znowu zasypia.
            </p>

            <p>
              O 3:15 budzi się Zosia. "Mamusiu, chce do domu."
            </p>

            <p>
              <em>"Wiem, kochanie. Jutro polecimy. Obiecuję."</em>
            </p>

            <p>
              Zasypiam około 4:00 rano. Półleżąc, w niewygodnej pozycji, z głową opartą o ścianę. Śpię może 45 minut.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Godzina 06:00 – Świt i nowa nadzieja
            </h2>

            <p>
              Budzę się z koszmarnym bólem karku. Dzieci śpią dalej. Terminal powoli budzi się do życia. Otwierają się pierwsze kawiarnie. Zapach świeżej kawy to najpiękniejszy zapach na świecie.
            </p>

            <p>
              Kupuję kawę i croissanty. Zostawiam dzieci pod okiem miłej pani obok (również utknęła z powodu anulowanego lotu) i idę się umyć w toalecie.
            </p>

            <p>
              Patrzę w lustro. Wyglądam jak zombie. Ale zombie, który zaraz wróci do domu.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Godzina 08:00 – Wreszcie boarding
            </h2>

            <p>
              Lot jest. Boarding rozpoczął się. Dzieci są zmęczone, ale podekscytowane. Zosia mówi wszystkim, że "spała na lotnisku jak prawdziwa podróżniczka".
            </p>

            <p>
              W samolocie Jaś i Zosia zasypiają przed startem. Ja trzymam ich za ręce i patrzę przez okno, jak Paryż znika za chmurami.
            </p>

            <p>
              <strong>Jesteśmy w drodze do domu.</strong>
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Co zrobiłam po powrocie
            </h2>

            <p>
              Złożyłam szczegółową reklamację do linii lotniczej. Dołączyłam:
            </p>
            <ul>
              <li>Kopi boarding pass'ów</li>
              <li>Potwierdzenie anulacji lotu</li>
              <li>Paragony za wydatki (dodatkowe posiłki, artykuły higieniczne)</li>
              <li>Zdjęcia dzieci śpiących na lotnisku (dokumentacja warunków)</li>
            </ul>

            <p>
              Po dwóch tygodniach dostałam odpowiedź odmowną. Linia tłumaczyła się "nadzwyczajnymi okolicznościami".
            </p>

            <p>
              Wtedy skorzystałam z <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-sky-700 underline font-medium">ClaimWinger</a> – serwisu, który pomaga dochodzić odszkodowań od linii lotniczych. Działają na zasadzie "no win – no fee", więc nie ryzykowałam niczego.
            </p>

            <p>
              Po trzech miesiącach otrzymaliśmy:
            </p>
            <ul>
              <li><strong>2400 EUR odszkodowania</strong> (600 EUR × 4 osoby za anulowany lot)</li>
              <li>Zwrot kosztów dodatkowych wydatków – 180 EUR</li>
            </ul>

            <p className="text-lg font-semibold">
              Łącznie: 2580 EUR (~11 000 zł)
            </p>

            <p>
              Czy to zwróciło nam te 24 godziny? Nie. Ale przynajmniej poczułam, że sprawiedliwości stało się zadość.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Praktyczny survival guide: Co spakować, gdy lecisz z dziećmi
            </h2>

            <Card className="my-8">
              <CardHeader>
                <CardTitle>🎒 Essentials w bagażu podręcznym (na wypadek opóźnienia)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Dla dziecka:</h4>
                    <ul className="list-disc ml-6 space-y-1">
                      <li>Pieluszki (2x więcej niż na sam lot!)</li>
                      <li>Mokre chusteczki</li>
                      <li>2-3 zmiany ubrań (body, koszulki, spodenki)</li>
                      <li>Kocyk/chusta (do przykrycia i jako poduszka)</li>
                      <li>Ulubiona zabawka/maskotka</li>
                      <li>Książeczki/kolorowanki</li>
                      <li>Tablet z bajkami OFFLINE</li>
                      <li>Słuchawki dla dzieci</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Jedzenie:</h4>
                    <ul className="list-disc ml-6 space-y-1">
                      <li>Przekąski niewymagające lodówki (krakersy, batoniki, suszone owoce)</li>
                      <li>Butelka/kubek niekapek z wodą</li>
                      <li>Mleko w proszku (jeśli dziecko pije)</li>
                      <li>Łyżeczka, serwetki</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Medycyna:</h4>
                    <ul className="list-disc ml-6 space-y-1">
                      <li>Nurofen/Apap dla dzieci</li>
                      <li>Termometr</li>
                      <li>Plaster, opatrunki</li>
                      <li>Leki na ewentualne dolegliwości (alergie, żołądek)</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Technologia:</h4>
                    <ul className="list-disc ml-6 space-y-1">
                      <li>Powerbank (naładowany!)</li>
                      <li>Kable do ładowania</li>
                      <li>Adapter (jeśli lecisz międzynarodowo)</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Dla Ciebie:</h4>
                    <ul className="list-disc ml-6 space-y-1">
                      <li>Dokumenty (paszporty, dowody, ubezpieczenie)</li>
                      <li>Kopia karty pokładowej</li>
                      <li>Gotówka + karty płatnicze</li>
                      <li>Leki dla siebie</li>
                      <li>Podstawowe kosmetyki</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Najczęściej zadawane pytania (FAQ)
            </h2>

            <Accordion type="single" collapsible className="mb-12">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">
                  Czy linia lotnicza musi zapewnić nocleg rodzinie z dziećmi przy opóźnieniu?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Tak. Zgodnie z rozporządzeniem UE 261/2004, jeśli lot jest opóźniony o ponad 5 godzin lub anulowany, linia lotnicza ma obowiązek zapewnić:</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Nocleg w hotelu</li>
                    <li>Transport hotel-lotnisko-hotel</li>
                    <li>Posiłki i napoje</li>
                  </ul>
                  <p className="mt-2">To dotyczy również rodzin z dziećmi – często mogą dostać pokój rodzinny lub dodatkowe wsparcie.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">
                  Co zabrać w bagażu podręcznym podróżując z małymi dziećmi?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Essentials na opóźnienie:</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Pieluszki (dużo więcej niż na sam lot)</li>
                    <li>Mokre chusteczki</li>
                    <li>Zmiana ubrań dla dziecka</li>
                    <li>Ulubiona zabawka/książka</li>
                    <li>Przekąski nie wymagające lodówki (krakersy, suszone owoce)</li>
                    <li>Butelka/kubek niekapek</li>
                    <li>Powerbank + ładowarka</li>
                    <li>Tablet z bajkami offline</li>
                    <li>Leki (Nurofen, Apap)</li>
                    <li>Kocyk/chusta</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left">
                  Gdzie na lotnisku znaleźć przestrzeń dla dzieci?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Większość dużych lotnisk europejskich ma:</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Dedykowane place zabaw (Family Zones)</li>
                    <li>Pokoje matki i dziecka z przewijakiem</li>
                    <li>Strefy cichsze z leżankami</li>
                    <li>Niektóre mają nawet mini-kina dla dzieci</li>
                  </ul>
                  <p className="mt-2">Sprawdź mapę lotniska online lub zapytaj w punkcie informacyjnym.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left">
                  Czy mogę dostać odszkodowanie za opóźniony lot podróżując z dziećmi?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Tak. Odszkodowanie przysługuje każdemu pasażerowi, niezależnie od wieku. Dziecko z własnym miejscem = pełne odszkodowanie (250-600 EUR w zależności od dystansu).</p>
                  <p className="mt-2">Oznacza to, że rodzina 2+2 może otrzymać nawet <strong>2400 EUR rekompensaty</strong> za jeden opóźniony lot.</p>
                  <p className="mt-2">Dziecko poniżej 2 lat (infant na kolanach) też może mieć prawo do odszkodowania, zależy od linii i taryfy.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left">
                  Jak zająć dzieci na lotnisku przez długie godziny?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Sprawdzone metody:</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li><strong>Spacery odkrywcze</strong> – zwiedzajcie terminale, patrzcie na samoloty</li>
                    <li><strong>Liczenie samolotów</strong> – kto pierwszy zobaczy Boeing 777?</li>
                    <li><strong>Kolorowanki</strong> – proste, ale skuteczne</li>
                    <li><strong>Tablet z bajkami</strong> – ratuje w krytycznych momentach</li>
                    <li><strong>Przekąski</strong> – jedzenie = zajęcie</li>
                    <li><strong>Play zones</strong> – jeśli lotnisko ma, wykorzystaj maksymalnie</li>
                    <li><strong>Nowe małe zabawki</strong> – niespodzianki trzymaj w rezerwie na "trudne momenty"</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger className="text-left">
                  Co jeśli dziecko zachoruje na lotnisku podczas opóźnienia?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Większość dużych lotnisk ma:</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li><strong>Punkt medyczny</strong> – sprawdź lokalizację na mapie lotniska</li>
                    <li><strong>Aptekę</strong> – podstawowe leki dostępne</li>
                    <li><strong>Medical emergency hotline</strong> – numer jest zazwyczaj podany w punktach informacyjnych</li>
                  </ul>
                  <p className="mt-2">W sytuacji poważnej choroby dziecka, linia lotnicza powinna umożliwić wcześniejszy powrót lub zapewnić odpowiednią opiekę medyczną. Dokumentuj wszystko – paragony, zaświadczenia lekarskie.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Card className="my-12 bg-gradient-to-br from-sky-50 to-blue-50 border-sky-200">
              <CardContent className="pt-8 pb-8">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Heart className="w-7 h-7 text-sky-600" />
                  Słowo na zakończenie
                </h3>
                <p className="text-lg mb-4">
                  Podróżowanie z dziećmi to przygoda. Czasami piękna, czasami... no cóż, ekstremalna. Ale każda trudna sytuacja nas wzmacnia. I daje niezłe historie do opowiadania.
                </p>
                <p className="text-lg">
                  Pamiętaj: jeśli Twój lot został anulowany lub opóźniony, masz <strong>prawa</strong>. Nie rezygnuj z dochodzenia odszkodowania tylko dlatego, że linia lotnicza Cię zniechęca. Twoja rodzina zasługuje na rekompensatę za zmarnowany czas i stres.
                </p>
                <p className="text-lg mt-4 font-semibold">
                  Bezpiecznych lotów! ✈️👶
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