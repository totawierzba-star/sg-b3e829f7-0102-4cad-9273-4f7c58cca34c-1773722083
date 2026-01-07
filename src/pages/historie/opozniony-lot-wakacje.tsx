import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Share2, Facebook, Twitter, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function OpoznionyLotBarcelona() {
  return (
    <>
      <SEO 
        title="Mój lot do Barcelony był opóźniony o 5 godzin – tak wyglądał ten dzień"
        description="Historia o tym, jak wymarzone wakacje w Hiszpanii zaczęły się od koszmaru na lotnisku i jak odkryłam, że pasażer ma swoje prawa."
        image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80"
        url="https://flystories.info/historie/opozniony-lot-wakacje"
        type="article"
        publishedTime="2026-01-05T10:00:00Z"
        author="Anna Kowalska"
      />
      
      <div className="min-h-screen bg-white">
        {/* Navigation */}
        <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <nav className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-blue-700 bg-clip-text text-transparent">
                FlyStories
              </Link>
              <div className="hidden md:flex items-center gap-6">
                <Link href="/historie" className="text-sky-600 font-medium">Historie</Link>
                <Link href="/poradniki-light" className="text-slate-700 hover:text-sky-600 transition-colors">Poradniki</Link>
                <Link href="/o-nas" className="text-slate-700 hover:text-sky-600 transition-colors">O nas</Link>
              </div>
            </div>
          </nav>
        </header>

        <main className="container mx-auto px-4 py-8">
          <Link href="/historie" className="inline-flex items-center text-slate-500 hover:text-sky-600 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Wróć do historii
          </Link>

          <article className="max-w-3xl mx-auto">
            {/* Article Header */}
            <header className="mb-12">
              <Badge variant="secondary" className="mb-4 text-sky-700 bg-sky-50 hover:bg-sky-100">
                Historie podróżnych
              </Badge>
              <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                Mój lot do Barcelony był opóźniony o 5 godzin – tak wyglądał ten dzień
              </h1>
              
              <div className="flex items-center justify-between border-y border-slate-100 py-6">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" />
                    <AvatarFallback>AK</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-slate-900">Anna Kowalska</p>
                    <div className="flex items-center gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> 5 stycznia 2026
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> 8 min czytania
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" className="text-slate-400 hover:text-[#1877F2]">
                    <Facebook className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-slate-400 hover:text-[#1DA1F2]">
                    <Twitter className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-slate-400 hover:text-[#0A66C2]">
                    <Linkedin className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </header>

            {/* Featured Image */}
            <div className="aspect-video relative rounded-xl overflow-hidden mb-12 bg-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=80"
                alt="Widok na płytę lotniska przez okno terminala"
                className="w-full h-full object-cover"
              />
              <p className="absolute bottom-2 right-4 text-xs text-white/70 bg-black/30 px-2 py-1 rounded">
                Fot. Unsplash
              </p>
            </div>

            {/* Content */}
            <div className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-a:text-sky-600 hover:prose-a:text-sky-700">
              <p className="lead text-xl text-slate-600 mb-8 font-serif italic">
                Miało być idealnie. Sangria na La Rambla jeszcze tego samego wieczoru, szybki check-in w hotelu i spacer brzegiem morza. Zamiast tego dostałam zimną kanapkę z automatu i pięć godzin gapienia się na tablicę odlotów, która bezlitośnie wyświetlała "DELAYED".
              </p>

              <p>
                Wszystko zaczęło się niewinnie. Przyjechałam na lotnisko z tym charakterystycznym dreszczykiem emocji, który towarzyszy każdemu początkowi wakacji. Walizka nadana, kontrola bezpieczeństwa przejścia błyskawicznie (o dziwo nikt nie kazał mi wyjmować płynów, których i tak nie miałam). Kupiłam kawę, usiadłam przy gate i czekałam na boarding.
              </p>

              <p>
                Godzina odlotu: 14:30. O 14:10 przy bramce wciąż nie było obsługi. O 14:20 pojawił się pierwszy komunikat: "Szanowni Państwo, z przyczyn operacyjnych boarding jest wstrzymany". Klasyk. Pomyślałam: "Okej, pół godziny, zdarza się". Wyciągnęłam książkę.
              </p>

              <h3>Kiedy nadzieja umiera ostatnia</h3>

              <p>
                O 15:00 na tablicy zmienił się status. Nowa godzina: 16:30. Wśród pasażerów przeszedł szmer niezadowolenia. Jakaś rodzina z małymi dziećmi zaczęła nerwowo przepakowywać bagaże podręczne w poszukiwaniu przekąsek. Biznesmen obok mnie głośno wzdychał, nerwowo stukając w telefon.
              </p>

              <p>
                Wtedy jeszcze nie wiedziałam, że to dopiero początek. O 16:30 przesunięto wylot na 18:00. O 18:00 na 19:30. Atmosfera gęstniała z minuty na minutę. Ludzie zaczęli koczować na podłodze, bo metalowe ławki przestały być wygodne po pierwszej godzinie. Ktoś spał na plecaku, ktoś inny kłócił się z obsługą, która – bądźmy szczerzy – wiedziała tyle samo co my. Czyli nic.
              </p>

              <div className="bg-sky-50 border-l-4 border-sky-500 p-6 my-8 not-prose rounded-r-lg">
                <h4 className="font-bold text-sky-900 mb-2">Czy wiesz, że?</h4>
                <p className="text-slate-700 mb-3">
                  W takiej sytuacji pasażerowie często czują się bezradni, nie wiedząc, że prawo stoi po ich stronie. Rozporządzenie UE 261/2004 jasno określa prawa pasażerów w przypadku opóźnień, odwołań i odmowy wejścia na pokład.
                </p>
                <p className="text-slate-700">
                  Jeśli chcesz dowiedzieć się więcej o swoich prawach jako pasażer, polecam zajrzeć na <a href="https://wise-flight.info" target="_blank" rel="noopener noreferrer" className="text-sky-600 font-medium underline hover:text-sky-700">wise-flight.info</a> – tam znajdziesz kompleksowe informacje o tym, co Ci przysługuje. Warto też sprawdzić <a href="https://problemlot.com" target="_blank" rel="noopener noreferrer" className="text-sky-600 font-medium underline hover:text-sky-700">problemlot.com</a>, gdzie w prosty sposób dowiesz się, jak działać w konkretnych sytuacjach.
                </p>
              </div>

              <p>
                W końcu, o 19:45, wsiedliśmy do samolotu. Byliśmy zmęczeni, głodni i źli. Kapitan przeprosił za "usterkę techniczną i konieczność podstawienia nowej maszyny". Brzmiało to sensownie, ale nie zwróciło nam straconego popołudnia w Barcelonie. Zamiast kolacji w tapas barze, zjadłam wymiętoszonego rogalika na pokładzie.
              </p>

              <h3>Odkrycie po powrocie</h3>

              <p>
                Gdy emocje opadły, a ja wróciłam z wakacji (które ostatecznie były udane, mimo fatalnego początku), zaczęłam rozmawiać o tej sytuacji ze znajomymi. "Słuchaj, 5 godzin to sporo" – powiedziała moja przyjaciółka Marta. "Powinnaś sprawdzić, czy nie należy ci się odszkodowanie".
              </p>

              <p>
                Początkowo machnęłam ręką. Odszkodowanie? Pewnie masa papierologii, pisma prawnicze, walka z linią lotniczą, która ma sztab prawników. Kto ma na to czas i siłę? Byłam przekonana, że gra jest niewarta świeczki, a moje nerwy są cenniejsze niż potencjalne paręset euro.
              </p>

              <p>
                Jednak ciekawość zwyciężyła. Zaczęłam czytać. Okazało się, że przy opóźnieniach powyżej 3 godzin, w przypadku lotów wewnątrz UE lub liniami europejskimi, przepisy są bardzo jasne. To nie jest "dobra wola" przewoźnika. To jest prawo.
              </p>

              <h3>Finał historii</h3>

              <p>
                Mój lot kwalifikował się do odszkodowania w wysokości 250 euro. To w zasadzie pokryło koszt moich biletów w obie strony! Co ciekawe, sama procedura nie musiała być drogą przez mękę.
              </p>

              <p>
                Dla wszystkich, którzy znaleźli się w podobnej sytuacji i nie chcą tracić czasu na samodzielną walkę z liniami lotniczymi (które, nie ukrywajmy, często grają na zwłokę), istnieją profesjonalne rozwiązania.
              </p>

              <div className="mt-12 p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 text-center not-prose">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Twój lot też był opóźniony?</h3>
                <p className="text-slate-600 mb-8 max-w-xl mx-auto">
                  Nie pozwól, aby Twoje nerwy i stracony czas poszły na marne. Sprawdź bezpłatnie, czy należy Ci się odszkodowanie – nawet do 600€ za pasażera.
                </p>
                <Button size="lg" className="bg-[#1e40af] hover:bg-blue-800 text-white font-semibold px-8 py-6 h-auto text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5">
                  <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    Sprawdź swoje odszkodowanie <ArrowLeft className="rotate-180 w-5 h-5" />
                  </a>
                </Button>
                <p className="text-xs text-slate-400 mt-4">
                  To nic nie kosztuje, a weryfikacja zajmuje tylko chwilę.
                </p>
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