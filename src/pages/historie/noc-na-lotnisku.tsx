import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowLeft, Moon, MapPin, Coffee } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NocNaLotnisku() {
  return (
    <>
      <SEO 
        title="Najgorsze lotniskowe noce w Europie – historie podróżnych"
        description="Zbiór autentycznych historii o spaniu na lotniskach. Od metalowych ławek w Luton po zimne podłogi w Bergamo. Survival w terminalu."
        image="https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800&q=80"
        url="https://flystories.info/historie/noc-na-lotnisku"
        type="article"
        publishedTime="2026-01-06T12:00:00Z"
        author="FlyStories Team"
      />
      
      <div className="min-h-screen bg-slate-50">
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

          <article className="max-w-4xl mx-auto">
            <header className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-6">
                <Moon className="w-4 h-4" /> Nocne przygody
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
                Lotniskowy <span className="text-indigo-600">Survival</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Kiedy hotel jest za drogi, a lot za wcześnie (albo za późno). 
                Historie ludzi, dla których terminal stał się sypialnią.
              </p>
            </header>

            <div className="space-y-12">
              {/* Story 1 */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/3 h-64 md:h-auto relative">
                    <img 
                      src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80" 
                      alt="Puste lotnisko w nocy" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-md text-sm flex items-center gap-2">
                      <MapPin className="w-3 h-3" /> Londyn Luton
                    </div>
                  </div>
                  <div className="p-8 md:w-2/3 flex flex-col justify-center">
                    <blockquote className="text-lg text-slate-700 italic mb-6">
                      "Myślałem, że jestem sprytny. Lot o 6 rano, po co płacić za hotel w Londynie? Przyjadę ostatnim autobusem i prześpię się na ławce. Błąd. Wielki błąd. Ławki na Luton mają metalowe podłokietniki co 50 cm. Zaprojektowane przez sadystę."
                    </blockquote>
                    <div className="flex items-center gap-4 border-t pt-4">
                      <Avatar>
                        <AvatarFallback className="bg-orange-100 text-orange-600">TM</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold text-slate-900">Tomek</p>
                        <p className="text-sm text-slate-500">Student architektury</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Story 2 */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="md:flex flex-row-reverse">
                  <div className="md:w-1/3 h-64 md:h-auto relative">
                    <img 
                      src="https://images.unsplash.com/photo-1517400508447-f8dd518b86db?w=600&q=80" 
                      alt="Spanie na lotnisku" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 rounded-md text-sm flex items-center gap-2">
                      <MapPin className="w-3 h-3" /> Mediolan Bergamo
                    </div>
                  </div>
                  <div className="p-8 md:w-2/3 flex flex-col justify-center">
                    <blockquote className="text-lg text-slate-700 italic mb-6">
                      "Ochrona budzi cię o 3 nad ranem, żeby sprawdzić bilet. Podłoga jest zimna, ale przynajmniej płaska. Najgorszy moment to ten, kiedy o 4:30 otwierają kawiarnię i zapach kawy miesza się z zapachem środków do czyszczenia podłóg. To zapach porażki."
                    </blockquote>
                    <div className="flex items-center gap-4 border-t pt-4">
                      <Avatar>
                        <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80" />
                        <AvatarFallback>KJ</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold text-slate-900">Karolina</p>
                        <p className="text-sm text-slate-500">Podróżniczka solo</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Context Block */}
              <Card className="bg-sky-50 border-sky-100">
                <CardContent className="p-8 text-center">
                  <Coffee className="w-12 h-12 text-sky-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Dlaczego w ogóle tam śpimy?</h3>
                  <p className="text-slate-600 mb-4 max-w-xl mx-auto">
                    Często wynika to z opóźnionych lotów przesiadkowych, o których linie informują w ostatniej chwili. 
                    Jeśli Twój lot został przesunięty na następny dzień, linia lotnicza ma obowiązek zapewnić Ci nocleg w hotelu.
                  </p>
                  <p className="text-slate-600 mb-6 max-w-xl mx-auto text-sm">
                    Czasami dochodzi do masowych opóźnień, jak podczas{" "}
                    <a 
                      href="https://rekompensatalot.info/paraliz-lotniska-amsterdam" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sky-600 hover:text-sky-700 underline font-medium"
                    >
                      paraliżu lotniska Amsterdam
                    </a>
                    , gdzie tysiące pasażerów musiało szukać miejsca do spania.
                  </p>
                  <Button variant="outline" className="border-sky-600 text-sky-600 hover:bg-sky-100">
                    <a href="https://wise-flight.info" target="_blank" rel="noopener noreferrer">
                      Sprawdź swoje prawa do noclegu
                    </a>
                  </Button>
                </CardContent>
              </Card>

              {/* Story 3 */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/3 h-64 md:h-auto relative">
                    <img 
                      src="https://images.unsplash.com/photo-1542296332-2e44a99cfef9?w=600&q=80" 
                      alt="Dziecko na walizce" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-md text-sm flex items-center gap-2">
                      <MapPin className="w-3 h-3" /> Paryż Beauvais
                    </div>
                  </div>
                  <div className="p-8 md:w-2/3 flex flex-col justify-center">
                    <blockquote className="text-lg text-slate-700 italic mb-6">
                      "Zamknęli terminal na noc. Serio. Wyrzucili nas na zewnątrz. W lutym. Byliśmy z dwójką dzieci. Skończyło się na tym, że znaleźliśmy całodobową poczekalnię autobusową, gdzie było chociaż +10 stopni. Nigdy więcej tanich linii o 6 rano z dziećmi."
                    </blockquote>
                    <div className="flex items-center gap-4 border-t pt-4">
                      <Avatar>
                        <AvatarFallback className="bg-purple-100 text-purple-600">MR</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold text-slate-900">Marta i Robert</p>
                        <p className="text-sm text-slate-500">Rodzice 5-latka i 3-latki</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 text-center">
              <p className="text-slate-500 italic mb-4">
                Masz swoją historię "z dreszczykiem" z lotniska?
              </p>
              <Button>
                <Link href="/o-nas">Opowiedz nam o tym</Link>
              </Button>
            </div>

            <div className="mt-12 p-8 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-4">A gdyby coś poszło nie tak z Twoim lotem?</h3>
              <p className="text-slate-300 mb-6 max-w-2xl">
                Noc na lotnisku to jedno. Ale jeśli Twój lot był opóźniony lub odwołany, a linia nie zapewniła noclegu (choć powinna), możesz mieć prawo do odszkodowania. Nie pozwól, aby stracone godziny poszły na marne.
              </p>
              <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 font-semibold">
                <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer">
                  Sprawdź swoje roszczenie
                </a>
              </Button>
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