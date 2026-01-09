import { SEO } from "@/components/SEO";
import Link from "next/link";
import { Plane, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const featuredStories = [
    {
      slug: "opozniony-lot-wakacje",
      title: "Mój lot do Barcelony był opóźniony o 5 godzin – tak wyglądał ten dzień",
      excerpt: "Wakacje miały być wymarzone. Plaża, sangria, spacery po Las Ramblas. Ale zanim tam dotarłam, czekało mnie 5 godzin frustracji na lotnisku...",
      date: "2026-01-05",
      author: "Anna Kowalska",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
      category: "Historie"
    },
    {
      slug: "noc-na-lotnisku",
      title: "Najgorsze lotniskowe noce w Europie – historie podróżnych",
      excerpt: "Zebraliśmy najciekawsze i najbardziej absurdalne historie od podróżnych, którzy spędzili noc na europejskich lotniskach...",
      date: "2026-01-03",
      author: "Michał Nowak",
      image: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800&q=80",
      category: "Historie"
    },
    {
      slug: "jak-odzyskac-pieniadze-za-loty",
      title: "Jak pasażerowie naprawdę odzyskują pieniądze za opóźnione i anulowane loty",
      excerpt: "Coraz więcej podróżnych odkrywa, że mogą otrzymać 250–600 euro rekompensaty za opóźnione lub anulowane loty. Dowiedz się, jak działa ten proces w praktyce i dlaczego warto znać swoje prawa.",
      date: "2026-01-09",
      author: "FlyStories Team",
      image: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&q=80",
      category: "Poradniki"
    }
  ];

  return (
    <>
      <SEO 
        title="FlyStories.info - Prawdziwe historie z podróży lotniczych"
        description="Emocjonujące opowieści, doświadczenia i ciekawostki z lotnisk i samolotów. Blog lifestylowy o podróżach, opóźnieniach i przygodach w powietrzu."
        image="/og-image.png"
        url="https://flystories.info"
      />
      
      <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-blue-50">
        {/* Header */}
        <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <nav className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="relative">
                  <Plane className="w-8 h-8 text-sky-600 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-pulse" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-blue-700 bg-clip-text text-transparent">
                  FlyStories
                </span>
              </Link>
              
              <div className="hidden md:flex items-center gap-8">
                <Link href="/historie" className="text-slate-700 hover:text-sky-600 transition-colors font-medium">
                  Historie
                </Link>
                <Link href="/poradniki-light" className="text-slate-700 hover:text-sky-600 transition-colors font-medium">
                  Poradniki
                </Link>
                <Link href="/o-nas" className="text-slate-700 hover:text-sky-600 transition-colors font-medium">
                  O nas
                </Link>
              </div>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-28">
          <div className="absolute inset-0 bg-gradient-to-br from-sky-100/50 via-transparent to-blue-100/30" />
          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-block mb-6 px-4 py-2 bg-sky-100 rounded-full text-sky-700 font-medium text-sm">
                ✈️ Prawdziwe historie z samolotów
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Podróże lotnicze to nie tylko
                <span className="block bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  miejsce docelowe
                </span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto">
                To emocje, przygody i czasem frustracje. Dzielimy się autentycznymi doświadczeniami podróżnych, 
                praktycznymi poradami i ciekawostkami z lotniczego świata.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" className="bg-sky-600 hover:bg-sky-700 text-lg px-8">
                  <Link href="/historie">
                    Czytaj historie
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 border-sky-600 text-sky-600 hover:bg-sky-50">
                  <Link href="/poradniki-light">
                    Zobacz poradniki
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Stories */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Najnowsze historie</h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Autentyczne opowieści z lotnisk i samolotów, które pokazują, 
                że podróż to coś więcej niż tylko przejazd
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {featuredStories.map((story) => (
                <Link 
                  key={story.slug} 
                  href={story.category === "Poradniki" ? `/poradniki-light/${story.slug}` : `/historie/${story.slug}`}
                >
                  <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer border-slate-200">
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={story.image} 
                        alt={story.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-sky-700">
                          {story.category}
                        </span>
                      </div>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-xl mb-2 group-hover:text-sky-600 transition-colors line-clamp-2">
                        {story.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-3 text-slate-600">
                        {story.excerpt}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(story.date).toLocaleDateString("pl-PL", {
                            year: "numeric",
                            month: "long",
                            day: "numeric"
                          })}
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {story.author}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" size="lg" className="border-sky-600 text-sky-600 hover:bg-sky-50">
                <Link href="/historie">
                  Zobacz wszystkie historie →
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-sky-600 to-blue-700">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Masz swoją historię?
              </h2>
              <p className="text-xl mb-8 text-sky-100">
                Każda podróż to przygoda. Podziel się swoim doświadczeniem 
                i pomóż innym podróżnym lepiej przygotować się na lot.
              </p>
              <Button size="lg" variant="secondary" className="bg-white text-sky-700 hover:bg-sky-50">
                <Link href="/o-nas">
                  Skontaktuj się z nami
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-300 py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Plane className="w-6 h-6 text-sky-400" />
                  <span className="text-xl font-bold text-white">FlyStories</span>
                </div>
                <p className="text-sm text-slate-400">
                  Autentyczne historie z podróży lotniczych i praktyczne porady dla podróżnych.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-white mb-3">Treści</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/historie" className="hover:text-sky-400 transition-colors">Historie</Link></li>
                  <li><Link href="/poradniki-light" className="hover:text-sky-400 transition-colors">Poradniki</Link></li>
                  <li><Link href="/o-nas" className="hover:text-sky-400 transition-colors">O nas</Link></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-white mb-3">Przydatne linki</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="https://wise-flight.info" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors">
                      Prawa pasażerów
                    </a>
                  </li>
                  <li>
                    <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors">
                      Odszkodowania
                    </a>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-white mb-3">Kontakt</h3>
                <p className="text-sm text-slate-400">
                  Masz pytania lub chcesz podzielić się swoją historią?
                </p>
                <Link href="/o-nas" className="text-sky-400 hover:text-sky-300 text-sm mt-2 inline-block">
                  Napisz do nas →
                </Link>
              </div>
            </div>
            
            <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
              © {new Date().getFullYear()} FlyStories.info. Wszystkie prawa zastrzeżone.
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}