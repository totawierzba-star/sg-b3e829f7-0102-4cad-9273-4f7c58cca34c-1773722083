import { SEO } from "@/components/SEO";
import Link from "next/link";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Historie() {
  const stories = [
    {
      slug: "opozniony-lot-wakacje",
      title: "Mój lot do Barcelony był opóźniony o 5 godzin – tak wyglądał ten dzień",
      excerpt: "Wakacje miały być wymarzone. Plaża, sangria, spacery po Las Ramblas. Ale zanim tam dotarłam, czekało mnie 5 godzin frustracji na lotnisku...",
      date: "2026-01-05",
      author: "Anna Kowalska",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
      readTime: "6 min"
    },
    {
      slug: "zgubiony-bagaz-historia",
      title: "Zgubiony bagaż dzień przed ślubem – jak przeżyłam najgorszy koszmar panny młodej",
      excerpt: "Suknia ślubna, buty, biżuteria – wszystko spakowane w jednej walizce. A walizka? Gdzieś między Warszawą a Santorini...",
      date: "2026-01-29",
      author: "Karolina Wiśniewska",
      image: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800&q=80",
      readTime: "8 min"
    },
    {
      slug: "24h-z-dziecmi-na-lotnisku",
      title: "Jak przetrwałam 24 godziny na lotnisku z dwójką małych dzieci",
      excerpt: "Odwołany lot. Brak hotelu. I dwójka dzieci w wieku 3 i 5 lat. Oto mój survival guide, którego nie znajdziesz w poradnikach...",
      date: "2026-01-29",
      author: "Magdalena Nowak",
      image: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80",
      readTime: "9 min"
    },
    {
      slug: "zgubiony-bagaz-rzym",
      title: "Zgubiony bagaż w Rzymie – weekend bez ubrań",
      excerpt: "Weekend w Wiecznym Mieście miał być idealny. Ale moja walizka postanowiła polecieć przez Monachium, podczas gdy ja byłam w Rzymie...",
      date: "2026-01-05",
      author: "Kasia Wiśniewska",
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80",
      readTime: "5 min"
    },
    {
      slug: "noc-na-lotnisku",
      title: "Najgorsze lotniskowe noce w Europie – historie podróżnych",
      excerpt: "Zebraliśmy najciekawsze i najbardziej absurdalne historie od podróżnych, którzy spędzili noc na europejskich lotniskach...",
      date: "2026-01-03",
      author: "Michał Nowak",
      image: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800&q=80",
      readTime: "7 min"
    }
  ];

  return (
    <>
      <SEO 
        title="Historie podróżnych - FlyStories.info"
        description="Autentyczne opowieści z lotów, lotnisk i podróży lotniczych. Emocje, frustracje i przygody podróżnych z całego świata."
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

        <div className="container mx-auto px-4 py-12">
          <Link href="/">
            <Button variant="ghost" className="mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Powrót do strony głównej
            </Button>
          </Link>

          <div className="max-w-4xl mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Historie podróżnych
            </h1>
            <p className="text-xl text-slate-600">
              Autentyczne opowieści z lotów i lotnisk. Emocje, przygody i momenty, 
              które sprawiają, że podróż lotnicza to coś więcej niż przemieszczanie się z punktu A do punktu B.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl">
            {stories.map((story) => (
              <Link key={story.slug} href={`/historie/${story.slug}`}>
                <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={story.image} 
                      alt={story.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-slate-700">
                      {story.readTime}
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-2xl mb-2 group-hover:text-sky-600 transition-colors">
                      {story.title}
                    </CardTitle>
                    <CardDescription className="text-slate-600 text-base leading-relaxed">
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
        </div>

        <footer className="bg-slate-900 text-slate-300 py-8 mt-16">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm">© {new Date().getFullYear()} FlyStories.info. Wszystkie prawa zastrzeżone.</p>
          </div>
        </footer>
      </div>
    </>
  );
}