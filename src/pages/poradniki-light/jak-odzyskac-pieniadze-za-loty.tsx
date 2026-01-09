import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowLeft, Plane, CheckCircle, Clock, AlertCircle, ExternalLink } from "lucide-react";

export default function JakOdzyskacPieniadzePage() {
  return (
    <>
      <SEO 
        title="Jak pasażerowie naprawdę odzyskują pieniądze za opóźnione i anulowane loty w 2026 roku"
        description="Coraz więcej podróżnych odkrywa, że mogą otrzymać 250–600 euro rekompensaty za opóźnione lub anulowane loty. Dowiedz się, jak działa ten proces w praktyce i dlaczego warto znać swoje prawa."
        image="https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=1200&q=80"
        url="https://flystories.info/poradniki-light/jak-odzyskac-pieniadze-za-loty"
        type="article"
        publishedTime="2026-01-09T10:00:00Z"
        author="FlyStories Team"
      />
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-slate-50">
        {/* Navigation */}
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="flex items-center space-x-2 group">
                <Plane className="w-6 h-6 text-sky-600 group-hover:text-sky-700 transition-colors" />
                <span className="text-xl font-bold bg-gradient-to-r from-sky-600 to-blue-700 bg-clip-text text-transparent">
                  FlyStories.info
                </span>
              </Link>
              <div className="flex items-center space-x-6">
                <Link href="/historie" className="text-slate-600 hover:text-sky-600 transition-colors font-medium">
                  Historie
                </Link>
                <Link href="/poradniki-light" className="text-slate-600 hover:text-sky-600 transition-colors font-medium">
                  Poradniki
                </Link>
                <Link href="/o-nas" className="text-slate-600 hover:text-sky-600 transition-colors font-medium">
                  O nas
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Article Content */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Back Button */}
          <Link 
            href="/poradniki-light" 
            className="inline-flex items-center text-sky-600 hover:text-sky-700 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Powrót do poradników
          </Link>

          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center space-x-2 text-sm text-slate-500 mb-4">
              <Clock className="w-4 h-4" />
              <span>8 min czytania</span>
              <span>•</span>
              <span>9 stycznia 2026</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Jak pasażerowie naprawdę odzyskują pieniądze za opóźnione i anulowane loty w 2026 roku
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Coraz więcej podróżnych odkrywa, że mogą otrzymać 250–600 euro rekompensaty za opóźnione lub anulowane loty. Dowiedz się, jak działa ten proces w praktyce.
            </p>
          </header>

          {/* Featured Image */}
          <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=1200&q=80" 
              alt="Pasażerowie na lotnisku sprawdzają informacje o lotach"
              className="w-full h-[400px] object-cover"
            />
          </div>

          {/* Article Body */}
          <div className="prose prose-lg max-w-none">
            <p className="text-lg leading-relaxed text-slate-700 mb-6">
              Jeszcze kilka lat temu odwołany albo opóźniony lot oznaczał dla pasażera jedno: frustrację, stracony czas i pieniądze, których raczej nikt nie odda. Dziś sytuacja wygląda zupełnie inaczej. Coraz więcej podróżnych dowiaduje się, że linie lotnicze w wielu przypadkach są zobowiązane wypłacić nawet 250–600 euro rekompensaty – tylko trzeba wiedzieć, jak po to sięgnąć.
            </p>

            <p className="text-lg leading-relaxed text-slate-700 mb-8">
              I właśnie tutaj zaczyna się nowa era podróżowania.
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6">
              Gdy linia lotnicza mówi „nie", a prawo mówi „tak"
            </h2>

            <p className="text-lg leading-relaxed text-slate-700 mb-6">
              Prawo unijne (rozporządzenie UE 261/2004) jasno określa, że jeśli lot zostanie:
            </p>

            <div className="bg-sky-50 border-l-4 border-sky-500 rounded-r-lg p-6 my-8">
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-sky-600 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-slate-700">odwołany,</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-sky-600 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-slate-700">opóźniony o ponad 3 godziny,</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-sky-600 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-slate-700">albo pasażerowi odmówiono wejścia na pokład,</span>
                </li>
              </ul>
              <p className="text-slate-700 mt-4 font-medium">
                to w większości przypadków przysługuje mu finansowa rekompensata.
              </p>
            </div>

            <p className="text-lg leading-relaxed text-slate-700 mb-6">
              Problem polega na tym, że linie lotnicze bardzo rzadko same informują o tych prawach. W praktyce pasażer najczęściej dostaje:
            </p>

            <ul className="space-y-2 mb-8 ml-6">
              <li className="text-slate-700">• automatycznego maila,</li>
              <li className="text-slate-700">• voucher,</li>
              <li className="text-slate-700">• lub po prostu ciszę.</li>
            </ul>

            <p className="text-lg leading-relaxed text-slate-700 mb-8">
              Wielu ludzi na tym etapie się poddaje.
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6">
              Historia z życia: 600 euro za jeden klik
            </h2>

            <div className="bg-gradient-to-br from-slate-50 to-sky-50 rounded-2xl p-8 my-8 border border-slate-200">
              <p className="text-lg leading-relaxed text-slate-700 mb-4">
                Anna, freelancerka z Krakowa, leciała w zeszłym roku z Barcelony do Berlina. Lot został odwołany w dniu wylotu. Linia zaproponowała zmianę rezerwacji na następny dzień i hotel, ale o pieniądzach nikt nawet nie wspomniał.
              </p>
              <p className="text-lg leading-relaxed text-slate-700 mb-4">
                Dopiero kilka dni później Anna trafiła na informację, że może jej się należeć 600 euro rekompensaty. Zamiast pisać reklamacje do przewoźnika, skorzystała z platformy{" "}
                <a 
                  href="https://claimwinger.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sky-600 hover:text-sky-700 font-semibold underline decoration-2 underline-offset-2"
                >
                  ClaimWinger
                </a>
                , która zajmuje się dochodzeniem takich roszczeń w imieniu pasażerów.
              </p>
              <p className="text-lg leading-relaxed text-slate-700 mb-4">
                Kilka tygodni później pieniądze trafiły na jej konto.
              </p>
              <blockquote className="border-l-4 border-sky-500 pl-6 italic text-slate-700">
                „Byłam w szoku, że linia nie poinformowała mnie o tym wprost. Gdybym nie sprawdziła tego sama, po prostu bym straciła te pieniądze" – mówi.
              </blockquote>
            </div>

            <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6">
              Dlaczego coraz więcej osób korzysta z wyspecjalizowanych platform
            </h2>

            <p className="text-lg leading-relaxed text-slate-700 mb-6">
              Oczywiście można próbować dochodzić roszczeń samodzielnie. Problem w tym, że:
            </p>

            <div className="bg-red-50 border-l-4 border-red-400 rounded-r-lg p-6 my-8">
              <ul className="space-y-3">
                <li className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-red-600 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-slate-700">formularze linii są skomplikowane,</span>
                </li>
                <li className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-red-600 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-slate-700">odpowiedzi często przychodzą po miesiącach,</span>
                </li>
                <li className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-red-600 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-slate-700">a przewoźnicy potrafią odrzucać reklamacje nawet wtedy, gdy pasażer ma rację.</span>
                </li>
              </ul>
            </div>

            <p className="text-lg leading-relaxed text-slate-700 mb-6">
              Dlatego na rynku pojawiły się firmy takie jak ClaimWinger, które:
            </p>

            <ul className="space-y-3 mb-8 ml-6">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                <span className="text-slate-700">sprawdzają, czy dany lot kwalifikuje się do rekompensaty,</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                <span className="text-slate-700">kontaktują się z linią,</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                <span className="text-slate-700">a w razie potrzeby kierują sprawę dalej.</span>
              </li>
            </ul>

            <p className="text-lg leading-relaxed text-slate-700 mb-8 font-semibold">
              Dla pasażera oznacza to jedno: zero papierologii i brak ryzyka – jeśli sprawa się nie uda, nic nie płaci.
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6">
              Nowa normalność w podróżach
            </h2>

            <p className="text-lg leading-relaxed text-slate-700 mb-6">
              Jeszcze dekadę temu odszkodowania za loty były domeną prawników i sądów. Dziś stają się czymś zupełnie normalnym. Tak jak kiedyś nikt nie wyobrażał sobie odzyskiwania pieniędzy za opóźniony pociąg, tak dziś coraz więcej podróżnych po prostu sprawdza swój lot w kilka minut online.
            </p>

            <p className="text-lg leading-relaxed text-slate-700 mb-8">
              Jeśli Twój lot został anulowany albo znacząco opóźniony, warto przynajmniej sprawdzić, czy przysługuje Ci rekompensata. W praktyce wiele osób jest zaskoczonych, że kilkaset euro leżało dosłownie „na stole".
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6">
              Co warto zapamiętać
            </h2>

            <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-8 my-8 border-2 border-sky-200">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-sky-600 mr-4 mt-1 flex-shrink-0" />
                  <span className="text-slate-700 text-lg">Linie lotnicze rzadko same informują o prawach pasażera.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-sky-600 mr-4 mt-1 flex-shrink-0" />
                  <span className="text-slate-700 text-lg">W UE w wielu przypadkach należy się finansowa rekompensata.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-sky-600 mr-4 mt-1 flex-shrink-0" />
                  <span className="text-slate-700 text-lg">
                    Platformy takie jak{" "}
                    <a 
                      href="https://claimwinger.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sky-600 hover:text-sky-700 font-semibold underline decoration-2 underline-offset-2"
                    >
                      ClaimWinger
                    </a>
                    {" "}sprawiają, że dochodzenie pieniędzy stało się szybkie i bezproblemowe.
                  </span>
                </li>
              </ul>
            </div>

            <p className="text-lg leading-relaxed text-slate-700 mt-8 mb-12">
              Podróże zawsze będą wiązać się z ryzykiem opóźnień i zmian. Różnica polega na tym, że dziś coraz więcej pasażerów nie wychodzi z nich z pustymi rękami.
            </p>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-sky-600 to-blue-700 rounded-2xl p-8 text-white my-12">
              <h3 className="text-2xl font-bold mb-4">Sprawdź, czy należy Ci się rekompensata</h3>
              <p className="text-sky-50 mb-6 text-lg">
                Jeśli Twój lot był opóźniony lub odwołany, możesz mieć prawo do odszkodowania od 250 do 600 euro. Sprawdź to w kilka minut bez żadnych kosztów.
              </p>
              <a 
                href="https://claimwinger.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center bg-white text-sky-700 px-6 py-3 rounded-lg font-semibold hover:bg-sky-50 transition-colors shadow-lg"
              >
                Sprawdź swój lot
                <ExternalLink className="w-5 h-5 ml-2" />
              </a>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-16 pt-12 border-t border-slate-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Przeczytaj również</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/historie/opozniony-lot-wakacje" className="group">
                <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200">
                  <img 
                    src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80" 
                    alt="Opóźniony lot"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors mb-2">
                      Mój lot do Barcelony był opóźniony o 5 godzin
                    </h4>
                    <p className="text-slate-600">
                      Historia podróży, która zmieniła sposób myślenia o prawach pasażera.
                    </p>
                  </div>
                </div>
              </Link>

              <Link href="/poradniki-light/odwolany-lot-co-teraz" className="group">
                <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200">
                  <img 
                    src="https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=600&q=80" 
                    alt="Odwołany lot"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors mb-2">
                      Odwołany lot – co teraz?
                    </h4>
                    <p className="text-slate-600">
                      Praktyczny przewodnik krok po kroku dla pasażera.
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </article>

        {/* Footer */}
        <footer className="bg-slate-900 text-white mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Plane className="w-6 h-6 text-sky-400" />
                  <span className="text-xl font-bold">FlyStories.info</span>
                </div>
                <p className="text-slate-400">
                  Prawdziwe historie z podróży lotniczych. Dzielimy się doświadczeniami, emocjami i wiedzą.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Nawigacja</h4>
                <ul className="space-y-2">
                  <li>
                    <Link href="/historie" className="text-slate-400 hover:text-white transition-colors">
                      Historie
                    </Link>
                  </li>
                  <li>
                    <Link href="/poradniki-light" className="text-slate-400 hover:text-white transition-colors">
                      Poradniki
                    </Link>
                  </li>
                  <li>
                    <Link href="/o-nas" className="text-slate-400 hover:text-white transition-colors">
                      O nas
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Przydatne linki</h4>
                <ul className="space-y-2">
                  <li>
                    <a 
                      href="https://wise-flight.info" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      Prawa pasażera
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://claimwinger.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      Dochodzenie odszkodowań
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
              <p>&copy; 2026 FlyStories.info. Wszystkie prawa zastrzeżone.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}