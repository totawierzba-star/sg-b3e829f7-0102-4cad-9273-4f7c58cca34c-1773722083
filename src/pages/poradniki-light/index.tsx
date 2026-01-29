import { SEO } from "@/components/SEO";
import Link from "next/link";
import { BookOpen, ArrowLeft, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function PoradnikiPage() {
  const guides = [
    {
      slug: "najgorsze-przesiadki-europa",
      title: "Najgorsze przesiadki w Europie – których lotnisk unikać (ranking 2026)",
      excerpt: "Frankfurt, Heathrow czy może Charles de Gaulle? Sprawdź ranking najbardziej problematycznych lotnisk przesiadkowych i dowiedz się, czego możesz się spodziewać.",
      readTime: "10 min",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80"
    },
    {
      slug: "ubezpieczenie-podrozne-czy-warto",
      title: "Czy opłaca się brać ubezpieczenie podróżne? Policzyłem na swoich lotach",
      excerpt: "Wydałem 2400 zł na ubezpieczenia w ciągu 3 lat. Czy to miało sens? Szczera analiza kosztów, praw pasażera i tego, kiedy ubezpieczenie jest (nie)potrzebne.",
      readTime: "11 min",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80"
    },
    {
      slug: "odwolany-lot-co-teraz",
      title: "Odwołany lot w dzień wyjazdu – jak uratowałem wakacje (praktyczny plan)",
      excerpt: "Mój lot został anulowany 6 godzin przed wylotem. Oto krok po kroku, jak uratowałem rodzinne wakacje i dostałem 1800 EUR odszkodowania.",
      readTime: "8 min",
      image: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80"
    },
    {
      slug: "jak-odzyskac-pieniadze-za-loty",
      title: "Jak pasażerowie naprawdę odzyskują pieniądze za opóźnione i anulowane loty w 2026 roku",
      excerpt: "Coraz więcej podróżnych odkrywa, że mogą otrzymać 250–600 euro rekompensaty za opóźnione lub anulowane loty. Dowiedz się, jak działa ten proces w praktyce.",
      readTime: "8 min",
      image: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&q=80"
    },
    {
      slug: "5-uslug-dla-podroznikow",
      title: "5 usług, które naprawdę ułatwiają życie nowoczesnym podróżnikom",
      excerpt: "Od odzyskiwania odszkodowań po zarządzanie zmianami w podróży - poznaj narzędzia, które każdy pasażer latający regularnie powinien znać.",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80"
    },
    {
      slug: "opoznienia-latem",
      title: "Dlaczego linie lotnicze tak często się spóźniają latem?",
      excerpt: "Analiza przyczyn letnich opóźnień: strajki, pogoda i przeciążenie infrastruktury. Dowiedz się, dlaczego Twój wakacyjny lot może się opóźnić.",
      readTime: "7 min",
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&q=80"
    },
    {
      slug: "jak-przetrwac-opoznienie",
      title: "Jak przetrwać opóźnienie na lotnisku i nie zwariować",
      excerpt: "Praktyczny poradnik survivalowy. Co robić, gdzie zjeść i jak zadbać o swój komfort, gdy tablica odlotów świeci na czerwono.",
      readTime: "5 min",
      image: "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800&q=80"
    },
    {
      slug: "co-zabrac-na-dlugi-lot",
      title: "Co zabrać na długi lot? Lista niezbędników",
      excerpt: "Komfort w klasie ekonomicznej jest możliwy. Zobacz naszą listę rzeczy, które zmienią 10-godzinną męczarnię w znośną podróż.",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80"
    }
  ];

  return (
    <>
      <SEO 
        title="Poradniki dla pasażerów - FlyStories.info"
        description="Praktyczne porady, jak radzić sobie z opóźnieniami, co spakować i jak podróżować bardziej komfortowo."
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

        <div className="container mx-auto px-4 py-12">
          <Link href="/">
            <Button variant="ghost" className="mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Powrót do strony głównej
            </Button>
          </Link>

          <div className="max-w-4xl mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Poradniki Light
            </h1>
            <p className="text-xl text-slate-600">
              Lekkie, praktyczne wskazówki dla każdego podróżnika. 
              Bez prawniczego żargonu – sama esencja podróżowania.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl">
            {guides.map((guide) => (
              <Link key={guide.slug} href={`/poradniki-light/${guide.slug}`}>
                <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={guide.image} 
                      alt={guide.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl mb-2 group-hover:text-sky-600 transition-colors">
                      {guide.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-3">
                      {guide.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Clock className="w-4 h-4" />
                      <span>Czas czytania: {guide.readTime}</span>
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