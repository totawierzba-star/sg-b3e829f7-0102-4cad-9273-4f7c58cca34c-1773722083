import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock, Luggage, AlertCircle, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function ZgubionyBagazHistoria() {
  return (
    <>
      <SEO 
        title="Co robić gdy zgubią Ci bagaż? Prawdziwe historie i praktyczne porady 2026"
        description="Zgubiony bagaż na lotnisku to koszmar każdego podróżnego. Przeczytaj autentyczne historie pasażerów i dowiedz się, jak skutecznie odzyskać walizkę i odszkodowanie."
      />

<script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Co robić gdy zgubią Ci bagaż? Prawdziwe historie i praktyczne porady",
            "description": "Zgubiony bagaż na lotnisku to koszmar każdego podróżnego. Przeczytaj autentyczne historie pasażerów i dowiedz się, jak skutecznie odzyskać walizkę i odszkodowanie.",
            "image": "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=1200&q=80",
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
                "name": "Co zrobić gdy linia lotnicza zgubi mój bagaż?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Natychmiast zgłoś brakujący bagaż w biurze Lost & Found na lotnisku przed opuszczeniem strefy odbioru bagażu. Otrzymasz numer PIR (Property Irregularity Report) - to Twój klucz do odzyskania walizki. Zachowaj wszystkie dokumenty: boarding pass, baggage tag i potwierdzenie zgłoszenia."
                }
              },
              {
                "@type": "Question",
                "name": "Ile czasu linia lotnicza ma na odnalezienie bagażu?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Według Konwencji Montrealskiej linie lotnicze mają 21 dni na odnalezienie bagażu. W praktyce 85% walizek wraca do właścicieli w ciągu 48 godzin. Jeśli bagaż nie zostanie odnaleziony w ciągu 21 dni, uznaje się go za trwale zgubiony."
                }
              },
              {
                "@type": "Question",
                "name": "Czy przysługuje mi odszkodowanie za zgubiony bagaż?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Tak. Możesz otrzymać: 1) Zwrot kosztów niezbędnych zakupów (odzież, artykuły higieniczne) podczas oczekiwania na bagaż, 2) Odszkodowanie do ~1350 EUR za trwale zgubiony bagaż według Konwencji Montrealskiej, 3) Rekompensatę za zawartość walizki (potrzebujesz dowodów zakupu)."
                }
              },
              {
                "@type": "Question",
                "name": "Jak zwiększyć szanse na odzyskanie zgubionego bagażu?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Kluczowe kroki: 1) Dodaj do walizki kartę z danymi kontaktowymi (wewnątrz i na zewnątrz), 2) Zrób zdjęcie walizki przed lotem, 3) Używaj wyraźnych, kolorowych identyfikatorów bagażu, 4) Przy przesiadkach zostaw minimum 2 godziny, 5) Zawsze zgłaszaj problem przed opuszczeniem lotniska."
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
              Co robić, gdy zgubią Ci bagaż – prawdziwe historie i praktyczne porady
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
                <span>8 min czytania</span>
              </div>
            </div>
          </div>

          <img 
            src="https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=1200&q=80" 
            alt="Zgubiony bagaż na lotnisku"
            className="w-full h-[400px] object-cover rounded-lg mb-8"
          />

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-slate-700 leading-relaxed mb-6">
              Stoisz przy taśmie bagażowej. Jedna walizka za drugą zjeżdża na karuzelę. Twojej jednak nie ma. Pięć minut. Dziesięć. Piętnaście. Taśma staje. Jesteś sam na pustej sali odbioru bagażu, a Twoja walizka jest... gdzieś.
            </p>

            <p>
              To scenariusz, który przeżywa rocznie <strong>ponad 25 milionów pasażerów</strong> na całym świecie. Zgubiony, opóźniony lub uszkodzony bagaż to jeden z najczęstszych problemów w podróżach lotniczych. Ale co tak naprawdę dzieje się, gdy linia lotnicza zgubi Twoją walizkę? I co możesz zrobić, żeby zwiększyć swoje szanse na szczęśliwe zakończenie?
            </p>

            <p>
              Przeczytaj prawdziwe historie podróżnych, którzy przeszli przez ten koszmar – i dowiedz się, jak poradzić sobie w takiej sytuacji.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6 flex items-center gap-3">
              <Luggage className="w-8 h-8 text-sky-600" />
              Historia 1: Ślub bez sukni – Karolina, 28 lat
            </h2>

            <p>
              <em>"Leciałam na ślub koleżanki do Aten. W walizce miałam suknię, buty, prezent i całą elegancką stylizację. Lot z przesiadką w Monachium."</em>
            </p>

            <p>
              Karolina dotarła do Aten. Jej walizka została w Monachium.
            </p>

            <p>
              <em>"Byłam w szoku. Ślub za 18 godzin, a ja mam tylko plecak podręczny z kosmetykami. Pracownik biura Lost & Found powiedział, że walizka przyleci następnym lotem – za 6 godzin. Dostałam numer PIR i... czekałam."</em>
            </p>

            <Card className="my-8 bg-amber-50 border-amber-200">
              <CardContent className="pt-6">
                <p className="font-semibold mb-2">Co zrobiła Karolina:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Natychmiast zgłosiła brak bagażu w biurze Lost & Found</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Otrzymała numer PIR (Property Irregularity Report)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Poszła do centrum handlowego i kupiła zastępczą sukienkę (zachowała paragon)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Walizka przyleciała po 8 godzinach – zdążyła na ślub</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <p>
              <em>"Po powrocie do Polski złożyłam reklamację i dostałam zwrot kosztów sukienki zastępczej – 450 zł. To nie pokryło stresu, ale przynajmniej coś."</em>
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Historia 2: Wyjazd służbowy bez garnituru – Marcin, 35 lat
            </h2>

            <p>
              Marcin leciał na ważną konferencję biznesową do Brukseli. W walizce: garnitur, koszule, notes z prezentacją i wizytówki.
            </p>

            <p>
              <em>"Lądujemy w Brukseli. Czekam przy taśmie. Wszyscy już odebrali bagaże. Mojej walizki nie ma. Panika. Prezentacja za 14 godzin, a ja wyglądam jak turysta w dresie."</em>
            </p>

            <p>
              Marcin poszedł do biura Lost & Found. Dowiedział się, że jego walizka... została w Warszawie. Nie załadowano jej na samolot.
            </p>

            <p>
              <em>"Dostałem numer PIR i informację, że bagaż przyleci wieczornym lotem. Poszedłem do sklepu, kupiłem garnitur za 300 euro. Nie miałem wyboru."</em>
            </p>

            <p>
              Walizka rzeczywiście dotarła wieczorem. Marcin zdążył na konferencję. Po miesiącu otrzymał zwrot kosztów garnituru od linii lotniczej.
            </p>

            <Card className="my-8 bg-sky-50 border-sky-200">
              <CardContent className="pt-6">
                <p className="font-semibold mb-3 text-lg">💡 Kluczowa lekcja z historii Marcina:</p>
                <p>
                  Jeśli lecisz na ważne wydarzenie (ślub, konferencja, spotkanie biznesowe), <strong>zawsze pakuj niezbędne rzeczy do bagażu podręcznego</strong>. Garnitur da się złożyć w pokrowcu, koszulę można doprasować w hotelu, a wizytówki zmieszczą się w kieszeni.
                </p>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Historia 3: Walizka, która odleciała do Tokio – Ania, 24 lata
            </h2>

            <p>
              Ania leciała z Gdańska przez Warszawę do Lizbony na tygodniowy urlop. Walizka miała inne plany.
            </p>

            <p>
              <em>"W Lizbonie dowiedziałam się, że moja walizka najpierw pojechała do Frankfurtu, potem do Paryża, a na końcu... do Tokio. Serio, JAK to w ogóle możliwe?!"</em>
            </p>

            <p>
              Przez 5 dni Ania chodziła w tych samych ubraniach, które miała na sobie w samolocie. Kupowała minimalne niezbędniki. Walizka wróciła do niej... dwa dni przed końcem urlopu.
            </p>

            <p>
              <em>"Byłam wściekła. Urlop zmarnowany. Po powrocie znalazłam informacje o <a href="https://wise-flight.info" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-sky-700 underline font-medium">prawach pasażera w przypadku problemów z bagażem</a> i złożyłam szczegółową reklamację."</em>
            </p>

            <p>
              Ania otrzymała:
            </p>
            <ul>
              <li>Zwrot kosztów niezbędnych zakupów (odzież, kosmetyki) – 650 zł</li>
              <li>Voucher na następny lot wartości 200 euro jako przeprosiny</li>
              <li>Oficjalny list z przeprosinami od linii lotniczej</li>
            </ul>

            <h2 className="text-3xl font-bold mt-12 mb-6 flex items-center gap-3">
              <AlertCircle className="w-8 h-8 text-sky-600" />
              Co NAPRAWDĘ dzieje się ze zgubionymi walizkami?
            </h2>

            <p>
              Większość zgubionego bagażu to tak naprawdę bagaż <strong>opóźniony</strong>, a nie permanentnie zgubiony. Oto najczęstsze przyczyny:
            </p>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              1. Zbyt krótki czas na przesiadkę
            </h3>
            <p>
              Jeśli masz przesiadkę krócej niż 90 minut, ryzyko, że bagaż się nie przełoży, znacząco rośnie. Szczególnie na dużych hubowych lotniskach jak Frankfurt, Paris CDG czy London Heathrow.
            </p>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              2. Błąd w etykiecie bagażowej
            </h3>
            <p>
              Czasami pracownik naziemny przyklei niewłaściwą etykietę. Twoja walizka leci do Madrytu zamiast do Mediolanu. System komputerowy myśli, że wszystko OK.
            </p>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              3. Problemy techniczne na lotnisku
            </h3>
            <p>
              Usterki w systemach bagażowych, strajki obsługi naziemnej, przeciążenie w szczycie sezonu – wszystko to może sprawić, że Twoja walizka zostanie "na ziemi".
            </p>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              4. Nietypowy kształt lub rozmiar
            </h3>
            <p>
              Walizki o nietypowych kształtach, bardzo ciężkie lub z wystającymi elementami mogą być wyjęte z automatycznego systemu i obsłużone ręcznie – co zwiększa ryzyko błędu.
            </p>

            <Card className="my-8 bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  Dobre wieści
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3">Według danych branżowych (SITA Baggage IT Insights 2025):</p>
                <ul className="space-y-2">
                  <li><strong>85% opóźnionych walizek</strong> wraca do właścicieli w ciągu 48 godzin</li>
                  <li><strong>95%</strong> w ciągu 5 dni</li>
                  <li>Tylko <strong>0,03%</strong> bagażu jest permanentnie zgubione</li>
                </ul>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Praktyczny przewodnik: Co zrobić, gdy zgubiły Ci bagaż
            </h2>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              Krok 1: Zgłoś problem NATYCHMIAST (przed opuszczeniem lotniska)
            </h3>
            <p>
              To najważniejsze. Idź do biura Lost & Found lub Property Irregularity (zazwyczaj w pobliżu taśm bagażowych). Otrzymasz:
            </p>
            <ul>
              <li><strong>Numer PIR</strong> (Property Irregularity Report) – Twój klucz do sprawy</li>
              <li>Formularz reklamacyjny</li>
              <li>Informację o przewidywanym czasie odbioru bagażu</li>
            </ul>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              Krok 2: Zachowaj WSZYSTKIE dokumenty
            </h3>
            <p>
              Będziesz potrzebować:
            </p>
            <ul>
              <li>Boarding pass (karta pokładowa)</li>
              <li>Baggage tag (naklejka bagażowa z Twojej walizki)</li>
              <li>Numer PIR</li>
              <li>Potwierdzenie zgłoszenia</li>
              <li>Paragony za niezbędne zakupy</li>
            </ul>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              Krok 3: Kup niezbędne rzeczy (i zachowuj paragony!)
            </h3>
            <p>
              Jeśli bagaż nie dotarł, a Ty potrzebujesz podstawowych rzeczy, kup je. Linie lotnicze zwracają <strong>uzasadnione koszty</strong> niezbędnych zakupów:
            </p>
            <ul>
              <li>Odzież (ubranie na zmianę, bielizna)</li>
              <li>Artykuły higieniczne (szczoteczka, pasta, dezodorant)</li>
              <li>Niezbędne leki (jeśli były w bagażu)</li>
            </ul>

            <p className="italic text-slate-600">
              Uwaga: "Niezbędne" to słowo klucz. Nie oczekuj zwrotu za luksusowe zakupy czy całą nową garderobę.
            </p>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              Krok 4: Śledź swoją walizkę
            </h3>
            <p>
              Większość linii lotniczych ma systemy trackingowe:
            </p>
            <ul>
              <li>WorldTracer (używany przez większość przewoźników)</li>
              <li>Aplikacje mobilne linii lotniczych</li>
              <li>Telefoniczne infolinie bagażowe</li>
            </ul>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              Krok 5: Złóż formalną reklamację
            </h3>
            <p>
              Masz <strong>7 dni</strong> na złożenie pisemnej reklamacji za opóźniony bagaż i <strong>21 dni</strong> za uszkodzony lub zgubiony.
            </p>

            <p>
              W reklamacji uwzględnij:
            </p>
            <ul>
              <li>Numer lotu i datę</li>
              <li>Numer PIR</li>
              <li>Opis bagażu i jego zawartości</li>
              <li>Wszystkie poniesione koszty z paragonami</li>
              <li>Żądanie konkretnej rekompensaty</li>
            </ul>

            <Card className="my-8 bg-sky-50 border-sky-200">
              <CardContent className="pt-6">
                <p className="font-semibold mb-3">💼 Pomoc w reklamacji</p>
                <p>
                  Jeśli linia lotnicza odmawia wypłaty odszkodowania lub zwleka z odpowiedzią, możesz skorzystać z profesjonalnej pomocy. Serwisy takie jak <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-sky-700 underline font-medium">ClaimWinger</a> specjalizują się w dochodzeniu roszczeń od linii lotniczych i działają na zasadzie "no win – no fee" (płacisz tylko jeśli wygrają Twoją sprawę).
                </p>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Jak ZAPOBIEGAĆ zgubieniu bagażu – 7 sprawdzonych tricków
            </h2>

            <div className="space-y-6 my-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">1. Dodaj kartę kontaktową wewnątrz i na zewnątrz walizki</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Jeśli zewnętrzna etykieta się oderwie, pracownicy lotniska wciąż będą mogli Cię znaleźć.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">2. Rób zdjęcie walizki przed każdym lotem</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Opisanie "czarna walizka" to jedno. Pokazanie konkretnego zdjęcia to zupełnie inna sprawa.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">3. Używaj wyraźnych, kolorowych identyfikatorów</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Jasnoróżowa wstążka, neonowy pasek, nietypowa naklejka – cokolwiek, co sprawi, że Twoja walizka będzie wyróżniać się z tłumu.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">4. Unikaj zbyt krótkich przesiadek</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Minimum 90 minut na dużych lotniskach, 120 minut jeśli musisz zmienić terminal.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">5. Zarejestruj się online i odpraw bagaż wcześnie</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Im więcej czasu ma obsługa naziemna na przeładunek, tym mniejsze ryzyko błędu.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">6. Usuń stare etykiety bagażowe</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Stare kody kreskowe mogą zmylić automatyczne systemy bagażowe.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">7. Pakuj smart: najważniejsze rzeczy w bagażu podręcznym</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Leki, dokumenty, jedna zmiana ubrań, ładowarka, kosmetyki podróżne. Jeśli walizka się zgubi, przynajmniej masz podstawy.</p>
                </CardContent>
              </Card>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Najczęściej zadawane pytania (FAQ)
            </h2>

            <Accordion type="single" collapsible className="mb-12">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">
                  Co zrobić gdy linia lotnicza zgubi mój bagaż?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Natychmiast zgłoś brakujący bagaż w biurze Lost & Found na lotnisku przed opuszczeniem strefy odbioru bagażu. Otrzymasz numer PIR (Property Irregularity Report) – to Twój klucz do odzyskania walizki. Zachowaj wszystkie dokumenty: boarding pass, baggage tag i potwierdzenie zgłoszenia.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">
                  Ile czasu linia lotnicza ma na odnalezienie bagażu?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Według Konwencji Montrealskiej linie lotnicze mają 21 dni na odnalezienie bagażu. W praktyce 85% walizek wraca do właścicieli w ciągu 48 godzin. Jeśli bagaż nie zostanie odnaleziony w ciągu 21 dni, uznaje się go za trwale zgubiony.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left">
                  Czy przysługuje mi odszkodowanie za zgubiony bagaż?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Tak. Możesz otrzymać:</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Zwrot kosztów niezbędnych zakupów (odzież, artykuły higieniczne) podczas oczekiwania na bagaż</li>
                    <li>Odszkodowanie do ~1350 EUR za trwale zgubiony bagaż według Konwencji Montrealskiej</li>
                    <li>Rekompensatę za zawartość walizki (potrzebujesz dowodów zakupu)</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left">
                  Jak zwiększyć szanse na odzyskanie zgubionego bagażu?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Kluczowe kroki:</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Dodaj do walizki kartę z danymi kontaktowymi (wewnątrz i na zewnątrz)</li>
                    <li>Zrób zdjęcie walizki przed lotem</li>
                    <li>Używaj wyraźnych, kolorowych identyfikatorów bagażu</li>
                    <li>Przy przesiadkach zostaw minimum 2 godziny</li>
                    <li>Zawsze zgłaszaj problem przed opuszczeniem lotniska</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left">
                  Czy ubezpieczenie podróżne pokrywa zgubiony bagaż?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Większość polis ubezpieczeniowych pokrywa zgubiony bagaż, ale zwykle z limitami (np. 500-2000 zł). Ważne: najpierw musisz złożyć reklamację do linii lotniczej. Ubezpieczenie wypłaci tylko różnicę między tym, co dostaniesz od przewoźnika, a rzeczywistą wartością strat. Zawsze czytaj drobny druk!</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger className="text-left">
                  Co jeśli linia lotnicza odmawia wypłaty odszkodowania?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Jeśli linia lotnicza odmawia lub zwleka z wypłatą, masz kilka opcji:</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Złóż skargę do urzędu lotnictwa cywilnego w kraju, gdzie zarejestrowani jest przewoźnik</li>
                    <li>Skorzystaj z serwisów dochodzenia odszkodowań jak ClaimWinger (działają na zasadzie "no win – no fee")</li>
                    <li>Ostateczna opcja: pozew do sądu (kosztowne, ale czasami konieczne przy wysokich kwotach)</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Card className="my-12 bg-gradient-to-br from-sky-50 to-blue-50 border-sky-200">
              <CardContent className="pt-8 pb-8">
                <h3 className="text-2xl font-bold mb-4">Podsumowanie: Co zapamiętać</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span><strong>Zgłoś problem natychmiast</strong> – przed opuszczeniem lotniska idź do Lost & Found</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span><strong>Zachowaj dokumenty</strong> – boarding pass, baggage tag, numer PIR, paragony</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span><strong>Kup niezbędne rzeczy</strong> – linia lotnicza zwróci uzasadnione koszty</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span><strong>Złóż reklamację w terminie</strong> – 7 dni za opóźnienie, 21 dni za zgubienie</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span><strong>Pakuj smart</strong> – najważniejsze rzeczy w bagażu podręcznym</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span><strong>Oznacz walizkę</strong> – identyfikatory, zdjęcia, dane kontaktowe</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <p className="text-lg text-slate-700 mt-8">
              Pamiętaj: zgubiony bagaż to stresująca sytuacja, ale w 95% przypadków kończy się szczęśliwie. Kluczem jest szybka reakcja, dokumentacja wszystkiego i znajomość swoich praw. A jeśli potrzebujesz wsparcia w dochodzeniu odszkodowania – nie wahaj się skorzystać z profesjonalnej pomocy.
            </p>

            <p className="text-lg text-slate-700 mt-4">
              Bezpiecznych lotów! ✈️
            </p>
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