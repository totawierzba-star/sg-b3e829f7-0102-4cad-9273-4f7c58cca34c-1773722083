import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowLeft, Luggage, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ZgubionyBagazRzym() {
  return (
    <>
      <SEO 
        title="Zgubiony bagaż w Rzymie – weekend bez ubrań"
        description="Historia weekendowej podróży do Rzymu, która zaczęła się od zgubionych walizek. Jak przetrwać bez bagażu i co zrobić w takiej sytuacji?"
        image="https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80"
        url="https://flystories.info/historie/zgubiony-bagaz-rzym"
        type="article"
        publishedTime="2026-01-05T14:00:00Z"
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
            <header className="mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-4">
                <Luggage className="w-4 h-4" /> Zgubiony bagaż
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                Weekend w Rzymie bez ubrań – moja przygoda ze zgubionym bagażem
              </h1>
              <p className="text-xl text-slate-600 font-serif italic">
                Miałam 48 godzin na zwiedzenie Wiecznego Miasta. Walizka miała inne plany.
              </p>
              <div className="flex items-center gap-4 text-sm text-slate-500 mt-4">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  2026-01-05
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  Rzym, Włochy
                </div>
              </div>
            </header>

            <div className="aspect-video relative rounded-xl overflow-hidden mb-12 bg-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1200&q=80"
                alt="Lotnisko w Rzymie"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-a:text-sky-600 hover:prose-a:text-sky-700">
              <p>
                Piątkowy wieczór. Lot Warszawa-Rzym ląduje z 20-minutowym opóźnieniem, ale jestem w dobrym humorze. Przecież to Rzym! Koloseum, Fontanna di Trevi, pasta carbonara... Lista atrakcji jest długa, weekend krótki, więc każda minuta się liczy.
              </p>

              <p>
                Staję przy taśmie bagażowej numer 4. Ludzie jeden po drugim odbierają swoje walizki. Czerwona. Czarna. Kolejna czarna. Niebieska w kwiatki. Moja nie nadchodzi. Taśma zwalnia. Zostaje kilka osób. Patrzymy na siebie pytająco. Nasza cisza mówi wszystko: "Twoja też nie przyjechała?"
              </p>

              <h3>Pierwszy szok: "We'll find it"</h3>
              <p>
                Lotnisko Fiumicino o 22:00. Biuro obsługi pasażerów wygląda jak punkt medyczny po katastrofie. Kolejka. Zmęczeni ludzie. Dziecko płacze. Ktoś gestykuluje w pięciu językach jednocześnie. Ja trzymam w ręku kartę pokładową i numer bagażowy, jakby to miało wszystko zmienić.
              </p>

              <p>
                Pani za kontuarem uśmiecha się uspokajająco: "Don't worry, madam. We'll find it. Probably in Warsaw or maybe Munich. Tomorrow morning you'll have it."
              </p>

              <p>
                Tomorrow morning. A ja mam rezerwację w restauracji za Trastevere za półtorej godziny i zero ubrań poza tymi, w których stoję. Sportowe buty, dżinsy i bluza. Plan był taki: elegancka kolacja, sobotnie zwiedzanie, niedzielny brunch przed lotem powrotnym. Bagaż miał sukienkę, szpilki, kosmetyki, ładowarkę...
              </p>

              <h3>48 godzin improwizacji</h3>
              <p>
                Sobotni poranek. Żadnej wiadomości o walizce. Dzwonię na infolinię. "Your luggage is located. We are processing delivery." Kiedy? "We cannot confirm exact time, madam."
              </p>

              <p>
                Więc idę na zakupy. Mała uliczka niedaleko Piazza Navona. Kupuję: t-shirt (15 euro), bieliznę (20 euro), podstawowe kosmetyki w Supermarkecie (30 euro), szczoteczkę do zębów (3 euro). Razem 68 euro na rzeczy, których normalnie bym nie potrzebowała.
              </p>

              <div className="bg-amber-50 border-l-4 border-amber-500 p-6 my-8 rounded-r-lg">
                <p className="font-semibold text-amber-900 mb-2">💡 Praktyczna rada:</p>
                <p className="text-amber-800 mb-0">
                  Zawsze miej w bagażu podręcznym: zmianę bielizny, podstawowe kosmetyki i ładowarkę. Ten mini-zestaw przetrwania uratuje ci nerwy, gdy walizka postanowi zwiedzać świat na własną rękę.
                </p>
              </div>

              <h3>Niedziela: walizka wraca, ja odlatuję</h3>
              <p>
                Niedziela, 11:00. Dzwonek do drzwi hotelu. Kurier z bagażem. Moja walizka faktycznie poleciała przez Monachium i spędziła tam weekend, podobnie jak ja w Rzymie – tyle że ona bez zwiedzania.
              </p>

              <p>
                Odbieram ją trzy godziny przed wylotem. Nie mam czasu nawet otworzyć. Lecę na lotnisko, odprawiam walizkę ponownie (tym razem trafia na czas) i w samolocie myślę: "To była przygoda."
              </p>

              <h3>Co z kosztami?</h3>
              <p>
                Miesiąc później przypominam sobie o tych 68 euro wydanych na zastępcze zakupy. Sprawdzam online: okazuje się, że linie lotnicze muszą zwrócić "rozsądne wydatki" poniesione przez pasażera, gdy bagaż jest opóźniony.
              </p>

              <p>
                Konwencja montrealska, rozporządzenia UE – brzmi poważnie, ale w praktyce chodzi o to, że jeśli linie zgubią twój bagaż, mogą być zobowiązane pokryć koszty niezbędnych zakupów (odzież, kosmetyki, leki).
              </p>

              <div className="mt-12 p-8 bg-sky-50 rounded-2xl border border-sky-100 not-prose">
                <div className="flex items-start gap-4 mb-6">
                  <Luggage className="w-10 h-10 text-sky-600 flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Zgubiony bagaż? To nie koniec świata</h3>
                    <p className="text-slate-600 text-lg">
                      Ale to dodatkowy koszt i stres. Sprawdź, czy należy ci się rekompensata za zakupy zastępcze i opóźniony bagaż.
                    </p>
                  </div>
                </div>
                <Button size="lg" className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-8 py-6 h-auto text-lg w-full sm:w-auto">
                  <a href="https://claimwinger.com/pl/opozniony-bagaz" target="_blank" rel="noopener noreferrer">
                    Sprawdź swoje prawa →
                  </a>
                </Button>
              </div>

              <h3>Lekcje z Rzymu</h3>
              <p>
                Czy weekend bez walizki zepsuł mi wyjazd? Trochę tak. Ale też nauczył mnie ważnej rzeczy: linie lotnicze to nie abstrakcyjne korporacje. To firmy świadczące usługę, za którą płacisz. I jeśli coś nie działa (opóźnienie, zgubiony bagaż, odwołany lot), masz prawo domagać się rekompensaty.
              </p>

              <p>
                Moja rzymska przygoda kosztowała mnie 68 euro i kawałek nerwów. Ale przynajmniej teraz wiem, że następnym razem nie będę się tylko denerwować – będę wiedział, co mogę zrobić.
              </p>

              <p className="text-slate-500 italic border-l-4 border-slate-200 pl-4">
                PS: Carbonara w Trastevere była wyśmienita. I jakoś nikt nie zwrócił uwagi, że miałam na sobie sportowe buty zamiast szpilek. Rzym ma to do siebie, że wszystko wybacza.
              </p>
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