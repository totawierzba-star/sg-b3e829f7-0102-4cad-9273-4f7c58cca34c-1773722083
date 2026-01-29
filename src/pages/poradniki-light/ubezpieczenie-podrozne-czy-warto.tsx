import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock, Shield, DollarSign, AlertCircle, CheckCircle, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function UbezpieczeniePodrozne() {
  return (
    <>
      <SEO 
        title="Czy ubezpieczenie podróżne naprawdę się opłaca? Analiza kosztów i korzyści 2026"
        description="Policzyłem koszty ubezpieczenia podróżnego vs prawa pasażera UE na swoich lotach. Zobacz czy przepłacasz i kiedy ubezpieczenie jest naprawdę potrzebne."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Czy ubezpieczenie podróżne naprawdę się opłaca? Policzyłem to na swoich lotach",
            "description": "Analiza kosztów ubezpieczenia podróżnego vs prawa pasażera UE. Zobacz czy przepłacasz i kiedy ubezpieczenie jest naprawdę potrzebne.",
            "image": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80",
            "author": {
              "@type": "Person",
              "name": "Michał Nowak"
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
                "name": "Czy potrzebuję ubezpieczenia podróżnego jeśli lecę w Europie?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Jeśli lecisz z/do/przez UE, masz automatyczne prawa pasażera (rozporządzenie UE 261/2004): odszkodowanie za opóźnienia 3h+ (250-600 EUR), nocleg i posiłki przy długich opóźnieniach, zwrot kosztów przy anulacji. Ubezpieczenie może być przydatne dla: kosztów medycznych (jeśli nie masz EKUZ), bagażu cennego (powyżej limitu linii), aktywności ekstremalnych, rezygnacji z podróży z przyczyn osobistych."
                }
              },
              {
                "@type": "Question",
                "name": "Ile kosztuje ubezpieczenie podróżne i czy warto?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Koszt: 2-5% wartości podróży (np. 50-150 zł za tygodniowy wyjazd za 3000 zł). Opłaca się gdy: lecisz poza Europę (brak praw UE 261/2004), podróżujesz do USA/Azji (wysokie koszty medyczne), masz drogie połączenia lotnicze (ryzyko missed connection), pakujesz sprzęt wart powyżej 1500 EUR (laptop, aparat), jedziesz na aktywności ekstremalne (narty, nurkowanie). NIE opłaca się gdy: lecisz w Europie (prawa pasażera wystarczą), masz EKUZ, nie pakujesz cennych rzeczy."
                }
              },
              {
                "@type": "Question",
                "name": "Co jest lepsze - ubezpieczenie czy odszkodowanie od linii lotniczej?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "To nie jest 'albo-albo' – te rzeczy się uzupełniają. Prawa pasażera UE (odszkodowanie) działają automatycznie przy opóźnieniach/anulacjach i nie zależą od ubezpieczenia. Ubezpieczenie pokrywa to, czego prawa pasażera nie obejmują (medycyna, rezygnacja z przyczyn osobistych, extreme sports). Najlepsza strategia: korzystaj z praw pasażera (darmowe), a ubezpieczenie bierz tylko gdy realnie potrzebujesz dodatkowego pokrycia."
                }
              },
              {
                "@type": "Question",
                "name": "Czy ubezpieczenie wypłaci odszkodowanie za opóźniony lot?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Zazwyczaj NIE. Większość polis ma zapis: 'ubezpieczenie wypłaca różnicę między odszkodowaniem od linii a rzeczywistą stratą'. Jeśli dostaniesz 600 EUR od linii lotniczej, ubezpieczenie prawdopodobnie nie wypłaci nic dodatkowego. Dlatego ZAWSZE najpierw składaj reklamację do linii lotniczej, a dopiero potem do ubezpieczyciela."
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
              Czy ubezpieczenie podróżne naprawdę się opłaca? Policzyłem to na swoich lotach
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-slate-600 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>29 stycznia 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Michał Nowak</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>10 min czytania</span>
              </div>
            </div>
          </div>

          <img 
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80" 
            alt="Kalkulator i dokumenty podróżne"
            className="w-full h-[400px] object-cover rounded-lg mb-8"
          />

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-slate-700 leading-relaxed mb-6">
              Każdy rok kupuję około 8-12 biletów lotniczych. Za każdym razem widzę ten sam checkbox przy finalizacji zamówienia: <strong>"Ubezpieczenie podróżne – tylko 89 zł"</strong>.
            </p>

            <p>
              Przez lata klikałem "Dodaj do koszyka" bez zastanowienia. To przecież "tylko" 89 zł. Lepiej dmuchać na zimne, prawda?
            </p>

            <p>
              Aż pewnego dnia zrobiłem coś, czego nie robiłem wcześniej: <strong>policzyłem</strong>.
            </p>

            <p>
              Ile wydałem na ubezpieczenia? Ile razy je wykorzystałem? I co ważniejsze – czy w ogóle były mi potrzebne?
            </p>

            <p>
              Wyniki zaskoczyły mnie. I prawdopodobnie zaskoczą też Ciebie.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6 flex items-center gap-3">
              <DollarSign className="w-8 h-8 text-sky-600" />
              Mój eksperyment: 5 lat, 47 lotów, 4183 zł na ubezpieczenia
            </h2>

            <p>
              Przeanalizowałem swoje loty z ostatnich 5 lat (2021-2025):
            </p>

            <Card className="my-8 bg-slate-50 border-slate-200">
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Liczba lotów:</span>
                    <span className="text-xl font-bold">47</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Koszt ubezpieczeń (łącznie):</span>
                    <span className="text-xl font-bold text-red-600">4 183 zł</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Średni koszt ubezpieczenia:</span>
                    <span className="text-xl font-bold">89 zł / lot</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Ile razy skorzystałem:</span>
                    <span className="text-xl font-bold text-amber-600">2 razy</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Ile wypłacono:</span>
                    <span className="text-xl font-bold text-green-600">450 zł</span>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-300">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-lg">Bilans:</span>
                    <span className="text-2xl font-bold text-red-600">-3 733 zł</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <p>
              <strong>Wniosek?</strong> Przez 5 lat przepłaciłem prawie <strong>4000 zł</strong> na ubezpieczenia, które praktycznie nie były mi potrzebne.
            </p>

            <p>
              Ale to nie koniec historii. Bo odkryłem coś jeszcze ważniejszego.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Plot twist: Miałem prawa pasażera i nawet o tym nie wiedziałem
            </h2>

            <p>
              W 2023 roku mój lot do Lizbony był opóźniony o 4,5 godziny. Byłem wściekły, zmęczony i... pokornie zaakceptowałem sytuację. "Cóż, takie rzeczy się zdarzają."
            </p>

            <p>
              Dopiero rok później, przypadkiem, dowiedziałem się o <a href="https://wise-flight.info" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-sky-700 underline font-medium">rozporządzeniu UE 261/2004 i prawach pasażera</a>.
            </p>

            <Card className="my-8 bg-sky-50 border-sky-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-6 h-6 text-sky-600" />
                  Co to są prawa pasażera UE 261/2004?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4">
                  Jeśli lecisz z/do/przez Unię Europejską, masz <strong>automatyczne prawa</strong> do odszkodowania w przypadku:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Opóźnienia 3h+:</strong> 250-600 EUR (w zależności od dystansu)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Anulacje:</strong> zwrot pieniędzy lub alternatywny lot + 250-600 EUR</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Odmowa wejścia na pokład (overbooking):</strong> 250-600 EUR</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Missed connection z winy linii:</strong> odszkodowanie + rebooking</span>
                  </li>
                </ul>
                <p className="mt-4 font-semibold">
                  I to wszystko <strong>niezależnie od tego, czy masz ubezpieczenie, czy nie!</strong>
                </p>
              </CardContent>
            </Card>

            <p>
              Złożyłem reklamację za tamten opóźniony lot. Po 3 miesiącach otrzymałem <strong>600 EUR (~2600 zł)</strong> odszkodowania.
            </p>

            <p>
              <strong>600 EUR.</strong> Za lot, za który "nie mogłem nic zrobić". Za lot, za który przepłaciłem 89 zł na ubezpieczenie, które nic nie pokryło.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Ubezpieczenie vs Prawa pasażera – porównanie
            </h2>

            <div className="overflow-x-auto my-8">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 p-3 text-left">Sytuacja</th>
                    <th className="border border-slate-300 p-3 text-left">Prawa pasażera UE 261/2004</th>
                    <th className="border border-slate-300 p-3 text-left">Ubezpieczenie podróżne</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 p-3 font-medium">Opóźnienie 3h+</td>
                    <td className="border border-slate-300 p-3">
                      <CheckCircle className="w-5 h-5 text-green-600 inline mr-2" />
                      250-600 EUR odszkodowania
                    </td>
                    <td className="border border-slate-300 p-3">
                      <XCircle className="w-5 h-5 text-red-600 inline mr-2" />
                      Zazwyczaj nie pokrywa (lub tylko różnicę)
                    </td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-slate-300 p-3 font-medium">Anulacja lotu</td>
                    <td className="border border-slate-300 p-3">
                      <CheckCircle className="w-5 h-5 text-green-600 inline mr-2" />
                      Zwrot + 250-600 EUR
                    </td>
                    <td className="border border-slate-300 p-3">
                      <XCircle className="w-5 h-5 text-red-600 inline mr-2" />
                      Zazwyczaj nie pokrywa
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 p-3 font-medium">Zgubiony bagaż</td>
                    <td className="border border-slate-300 p-3">
                      <CheckCircle className="w-5 h-5 text-green-600 inline mr-2" />
                      Do ~1350 EUR (Konwencja Montrealska)
                    </td>
                    <td className="border border-slate-300 p-3">
                      <CheckCircle className="w-5 h-5 text-green-600 inline mr-2" />
                      Zazwyczaj 500-2000 zł (tylko różnica)
                    </td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-slate-300 p-3 font-medium">Koszty medyczne</td>
                    <td className="border border-slate-300 p-3">
                      <XCircle className="w-5 h-5 text-red-600 inline mr-2" />
                      Nie pokrywa
                    </td>
                    <td className="border border-slate-300 p-3">
                      <CheckCircle className="w-5 h-5 text-green-600 inline mr-2" />
                      Tak (do limitu polisy)
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 p-3 font-medium">Rezygnacja z podróży (choroba)</td>
                    <td className="border border-slate-300 p-3">
                      <XCircle className="w-5 h-5 text-red-600 inline mr-2" />
                      Nie pokrywa
                    </td>
                    <td className="border border-slate-300 p-3">
                      <CheckCircle className="w-5 h-5 text-green-600 inline mr-2" />
                      Tak (jeśli masz tę opcję)
                    </td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-slate-300 p-3 font-medium">Koszt</td>
                    <td className="border border-slate-300 p-3">
                      <span className="font-bold text-green-600">0 zł (automatyczne)</span>
                    </td>
                    <td className="border border-slate-300 p-3">
                      <span className="font-bold text-red-600">50-200 zł / podróż</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-6 flex items-center gap-3">
              <AlertCircle className="w-8 h-8 text-sky-600" />
              Kiedy ubezpieczenie JEST potrzebne?
            </h2>

            <p>
              Dobra, czyli ubezpieczenie to oszustwo? <strong>Nie!</strong>
            </p>

            <p>
              Są sytuacje, w których ubezpieczenie podróżne ma sens. Ale musisz wiedzieć kiedy.
            </p>

            <Card className="my-8 bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  Ubezpieczenie WARTO kupić gdy:
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3">
                  <li>
                    <strong>1. Lecisz poza Europę</strong>
                    <p className="text-slate-600 mt-1">Loty poza UE/Szwajcarią/Norwegią/Islandią nie podlegają prawom pasażera. Ubezpieczenie jest jedyną ochroną.</p>
                  </li>
                  <li>
                    <strong>2. Koszty medyczne w USA/Azji</strong>
                    <p className="text-slate-600 mt-1">W USA wizyta w szpitalu może kosztować 10 000-50 000 USD. Ubezpieczenie z pokryciem medycznym to must-have.</p>
                  </li>
                  <li>
                    <strong>3. Drogie połączenia lotnicze</strong>
                    <p className="text-slate-600 mt-1">Jeśli masz 3-4 przesiadki i jeden opóźniony lot może zepsuć całą podróż (np. rejs, konferencja) – ubezpieczenie da spokój.</p>
                  </li>
                  <li>
                    <strong>4. Cenny sprzęt</strong>
                    <p className="text-slate-600 mt-1">Pakujesz laptop za 8000 zł, aparat za 12000 zł? Ubezpieczenie bagażu może mieć sens (ale czytaj drobny druk!).</p>
                  </li>
                  <li>
                    <strong>5. Aktywności ekstremalne</strong>
                    <p className="text-slate-600 mt-1">Narty, snowboard, nurkowanie, wspinaczka – standardowe prawa pasażera tego nie pokrywają.</p>
                  </li>
                  <li>
                    <strong>6. Możliwość rezygnacji z przyczyn osobistych</strong>
                    <p className="text-slate-600 mt-1">Jeśli przewidujesz, że możesz musieć odwołać podróż (choroba w rodzinie, niestabilna praca) – opcja "rezygnacja z podróży" może się opłacić.</p>
                  </li>
                </ol>
              </CardContent>
            </Card>

            <Card className="my-8 bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <XCircle className="w-6 h-6 text-red-600" />
                  Ubezpieczenie NIE JEST potrzebne gdy:
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Lecisz w Europie</strong> – prawa pasażera UE pokrywają większość problemów</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Masz EKUZ</strong> (Europejska Karta Ubezpieczenia Zdrowotnego) – pokrywa leczenie w UE</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Nie pakujesz cennych rzeczy</strong> – limit linii lotniczej (~1350 EUR) wystarczy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Krótka podróż (weekend)</strong> – ryzyko vs koszt się nie bilansuje</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Tani bilet</strong> – ubezpieczenie kosztuje 20-30% ceny biletu? Bez sensu.</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Moja obecna strategia (oszczędzam ~2000 zł rocznie)
            </h2>

            <p>
              Od kiedy zrozumiałem jak działają prawa pasażera, całkowicie zmieniłem podejście do ubezpieczeń:
            </p>

            <div className="space-y-6 my-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">✈️ Loty w Europie (80% moich podróży)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p><strong>Ubezpieczenie:</strong> NIE</p>
                  <p className="text-slate-600 mt-2">
                    Prawa pasażera UE pokrywają opóźnienia, anulacje, zgubiony bagaż. EKUZ pokrywa medycynę. Oszczędzam ~1600 zł/rok.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">🌍 Loty do USA/Azji (15% moich podróży)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p><strong>Ubezpieczenie:</strong> TAK (z wysokim pokryciem medycznym)</p>
                  <p className="text-slate-600 mt-2">
                    Koszty medyczne w USA mogą być absurdalnie wysokie. Tu ubezpieczenie jest must-have. Koszt: ~150-250 zł.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">🎿 Wyjazdy narciarskie (5% moich podróży)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p><strong>Ubezpieczenie:</strong> TAK (z pokryciem sportów zimowych)</p>
                  <p className="text-slate-600 mt-2">
                    Kontuzja na stoku może być droga. Ubezpieczenie narciarskie to must. Koszt: ~120-180 zł.
                  </p>
                </CardContent>
              </Card>
            </div>

            <p>
              <strong>Wynik:</strong> Zamiast 4000 zł na 5 lat, wydaję ~600 zł. <strong>Oszczędność: ~3400 zł.</strong>
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Co robię zamiast kupowania ubezpieczenia?
            </h2>

            <p>
              Jeśli nie kupuję ubezpieczenia przy każdym locie, to co robię zamiast tego?
            </p>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              1. Znam swoje prawa pasażera
            </h3>
            <p>
              Opóźnienie? Anulacja? Zgubiony bagaż? Wiem dokładnie, co mi się należy i jak to wyegzekwować. To darmowe 250-600 EUR "ubezpieczenie" wbudowane w prawo UE.
            </p>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              2. Dokumentuję wszystko
            </h3>
            <p>
              Robię zdjęcia: boarding pass, tablica odlotów, potwierdzenia. Jeśli coś pójdzie nie tak, mam wszystkie dowody do reklamacji.
            </p>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              3. Korzystam z serwisów reklamacyjnych
            </h3>
            <p>
              Jeśli linia odmawia wypłaty odszkodowania (a często odmawia), korzystam z serwisów takich jak <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-sky-700 underline font-medium">ClaimWinger</a>. Działają na zasadzie "no win – no fee" – płacę tylko jeśli wygrają. Zero ryzyka.
            </p>

            <h3 className="text-2xl font-semibold mt-8 mb-4">
              4. Mam EKUZ (darmowe!)
            </h3>
            <p>
              Europejska Karta Ubezpieczenia Zdrowotnego – darmowa, ważna 5 lat, pokrywa koszty leczenia w całej UE. Wyrobisz w NFZ w 10 minut.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">
              Najczęściej zadawane pytania (FAQ)
            </h2>

            <Accordion type="single" collapsible className="mb-12">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">
                  Czy potrzebuję ubezpieczenia podróżnego jeśli lecę w Europie?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Jeśli lecisz z/do/przez UE, masz automatyczne prawa pasażera (rozporządzenie UE 261/2004):</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Odszkodowanie za opóźnienia 3h+ (250-600 EUR)</li>
                    <li>Nocleg i posiłki przy długich opóźnieniach</li>
                    <li>Zwrot kosztów przy anulacji</li>
                  </ul>
                  <p className="mt-2">Ubezpieczenie może być przydatne dla: kosztów medycznych (jeśli nie masz EKUZ), bagażu cennego (powyżej limitu linii), aktywności ekstremalnych, rezygnacji z podróży z przyczyn osobistych.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">
                  Ile kosztuje ubezpieczenie podróżne i czy warto?
                </AccordionTrigger>
                <AccordionContent>
                  <p><strong>Koszt:</strong> 2-5% wartości podróży (np. 50-150 zł za tygodniowy wyjazd za 3000 zł).</p>
                  <p className="mt-2"><strong>Opłaca się gdy:</strong></p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Lecisz poza Europę (brak praw UE 261/2004)</li>
                    <li>Podróżujesz do USA/Azji (wysokie koszty medyczne)</li>
                    <li>Masz drogie połączenia lotnicze (ryzyko missed connection)</li>
                    <li>Pakujesz sprzęt wart powyżej 1500 EUR (laptop, aparat)</li>
                    <li>Jedziesz na aktywności ekstremalne (narty, nurkowanie)</li>
                  </ul>
                  <p className="mt-2"><strong>NIE opłaca się gdy:</strong> lecisz w Europie (prawa pasażera wystarczą), masz EKUZ, nie pakujesz cennych rzeczy.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left">
                  Co jest lepsze - ubezpieczenie czy odszkodowanie od linii lotniczej?
                </AccordionTrigger>
                <AccordionContent>
                  <p>To nie jest "albo-albo" – te rzeczy się uzupełniają.</p>
                  <p className="mt-2"><strong>Prawa pasażera UE (odszkodowanie)</strong> działają automatycznie przy opóźnieniach/anulacjach i nie zależą od ubezpieczenia.</p>
                  <p className="mt-2"><strong>Ubezpieczenie</strong> pokrywa to, czego prawa pasażera nie obejmują (medycyna, rezygnacja z przyczyn osobistych, extreme sports).</p>
                  <p className="mt-2 font-semibold">Najlepsza strategia: korzystaj z praw pasażera (darmowe), a ubezpieczenie bierz tylko gdy realnie potrzebujesz dodatkowego pokrycia.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left">
                  Czy ubezpieczenie wypłaci odszkodowanie za opóźniony lot?
                </AccordionTrigger>
                <AccordionContent>
                  <p><strong>Zazwyczaj NIE.</strong> Większość polis ma zapis: "ubezpieczenie wypłaca różnicę między odszkodowaniem od linii a rzeczywistą stratą".</p>
                  <p className="mt-2">Jeśli dostaniesz 600 EUR od linii lotniczej, ubezpieczenie prawdopodobnie nie wypłaci nic dodatkowego.</p>
                  <p className="mt-2 font-semibold">Dlatego ZAWSZE najpierw składaj reklamację do linii lotniczej, a dopiero potem do ubezpieczyciela.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left">
                  Jak wybrać dobre ubezpieczenie podróżne?
                </AccordionTrigger>
                <AccordionContent>
                  <p>Sprawdź:</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li><strong>Suma ubezpieczenia:</strong> min. 50 000 EUR dla Europy, 100 000+ EUR dla USA/Azji</li>
                    <li><strong>Zakres:</strong> koszty medyczne, następstwa nieszczęśliwych wypadków, OC, bagaż</li>
                    <li><strong>Wyłączenia:</strong> czytaj BARDZO dokładnie co NIE jest pokryte</li>
                    <li><strong>Assistance 24h:</strong> kontakt w nagłych wypadkach</li>
                    <li><strong>Rezygnacja z podróży:</strong> jeśli przewidujesz możliwość odwołania</li>
                  </ul>
                  <p className="mt-2">Porównaj polisy na: rankomat.pl, ubea.pl, mubi.pl.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger className="text-left">
                  Co to jest EKUZ i czy zastępuje ubezpieczenie?
                </AccordionTrigger>
                <AccordionContent>
                  <p><strong>EKUZ (Europejska Karta Ubezpieczenia Zdrowotnego)</strong> – darmowa karta, którą możesz wyrobić w NFZ (ważna 5 lat).</p>
                  <p className="mt-2"><strong>Co pokrywa:</strong> koszty leczenia w krajach UE/EOG na takich samych zasadach jak mieszkańcy danego kraju.</p>
                  <p className="mt-2"><strong>Czy zastępuje ubezpieczenie?</strong> Częściowo – pokrywa leczenie, ale nie pokrywa:</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Transportu medycznego do Polski</li>
                    <li>Leczenia poza UE</li>
                    <li>Prywatnej opieki medycznej</li>
                    <li>Bagażu, anulacji podróży, OC</li>
                  </ul>
                  <p className="mt-2 font-semibold">Dla podróży po Europie: EKUZ często wystarczy. Poza Europą: potrzebne pełne ubezpieczenie.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Card className="my-12 bg-gradient-to-br from-sky-50 to-blue-50 border-sky-200">
              <CardContent className="pt-8 pb-8">
                <h3 className="text-2xl font-bold mb-4">Podsumowanie: Moja strategia na 2026</h3>
                <div className="space-y-3">
                  <p className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span><strong>Loty w Europie:</strong> NIE kupuję ubezpieczenia (prawa pasażera + EKUZ wystarczają)</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span><strong>USA/Azja:</strong> TAK, zawsze z wysokim pokryciem medycznym</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span><strong>Narty/extreme sports:</strong> TAK, z pokryciem aktywności</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span><strong>Krótkie weekendy:</strong> NIE (chyba że poza UE)</span>
                  </p>
                </div>
                <p className="mt-6 font-semibold text-lg">
                  Oszczędność: ~2000 zł rocznie. I pełna świadomość swoich praw. 💪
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