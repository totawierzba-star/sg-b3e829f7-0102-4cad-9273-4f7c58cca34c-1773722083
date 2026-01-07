import { SEO } from "@/components/SEO";
import Link from "next/link";
import { ArrowLeft, Heart, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <>
      <SEO 
        title="O nas - FlyStories.info"
        description="Misja FlyStories: budujemy społeczność świadomych podróżnych. Poznaj naszą historię i cel."
        url="https://flystories.info/o-nas"
      />
      
      <div className="min-h-screen bg-white">
        <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <nav className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-blue-700 bg-clip-text text-transparent">
                FlyStories
              </Link>
              <div className="flex items-center gap-6">
                <Link href="/historie" className="text-slate-700 hover:text-sky-600 transition-colors">Historie</Link>
                <Link href="/poradniki-light" className="text-slate-700 hover:text-sky-600 transition-colors">Poradniki</Link>
                <Link href="/o-nas" className="text-sky-600 font-medium">O nas</Link>
              </div>
            </div>
          </nav>
        </header>

        <main className="container mx-auto px-4 py-12">
          <Link href="/">
            <Button variant="ghost" className="mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Powrót
            </Button>
          </Link>

          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 text-slate-900">Dlaczego powstało FlyStories?</h1>
            
            <div className="prose prose-lg prose-slate text-slate-600">
              <p className="lead text-xl mb-8">
                Podróże lotnicze to coś więcej niż logistyka. To emocje – od ekscytacji przed startem, 
                przez zachwyt widokami z okna, aż po zmęczenie i frustrację, gdy coś idzie nie tak.
              </p>

              <p className="mb-6">
                Stworzyliśmy <strong>FlyStories.info</strong>, aby dać przestrzeń na te historie. 
                Chcemy pokazać ludzką twarz podróżowania. Nie jesteśmy prawnikami ani linią lotniczą. 
                Jesteśmy pasażerami – takimi jak Ty.
              </p>

              <div className="grid md:grid-cols-3 gap-8 my-12 not-prose">
                <div className="text-center p-6 bg-sky-50 rounded-xl">
                  <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold mb-2">Emocje</h3>
                  <p className="text-sm">Dzielimy się prawdziwymi przeżyciami, a nie suchymi faktami.</p>
                </div>
                <div className="text-center p-6 bg-blue-50 rounded-xl">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold mb-2">Społeczność</h3>
                  <p className="text-sm">Łączymy ludzi, którzy kochają latać (nawet z przeszkodami).</p>
                </div>
                <div className="text-center p-6 bg-indigo-50 rounded-xl">
                  <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold mb-2">Wsparcie</h3>
                  <p className="text-sm">Wskazujemy drogę do pomocy, gdy podróż się komplikuje.</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold mt-12 mb-4 text-slate-900">Nasza sieć pomocy</h2>
              <p className="mb-6">
                FlyStories to lifestylowa część szerszego ekosystemu, który ma na celu wspieranie pasażerów:
              </p>
              
              <ul className="space-y-4 list-none pl-0">
                <li className="flex gap-4 items-start p-4 border rounded-lg hover:border-sky-300 transition-colors">
                  <span className="text-2xl">🎓</span>
                  <div>
                    <strong className="block text-slate-900">Wiedza i Edukacja</strong>
                    <a href="https://wise-flight.info" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline font-medium">
                      wise-flight.info
                    </a>
                    <p className="text-sm mt-1">Tu znajdziesz konkretne informacje o prawach pasażera, przepisach i regulacjach.</p>
                  </div>
                </li>
                
                <li className="flex gap-4 items-start p-4 border rounded-lg hover:border-sky-300 transition-colors">
                  <span className="text-2xl">⚖️</span>
                  <div>
                    <strong className="block text-slate-900">Rozwiązanie problemów</strong>
                    <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline font-medium">
                      claimwinger.com
                    </a>
                    <p className="text-sm mt-1">Profesjonalna pomoc w uzyskaniu odszkodowania za opóźniony lub odwołany lot.</p>
                  </div>
                </li>
              </ul>

              <h2 className="text-2xl font-bold mt-12 mb-4 text-slate-900">Kontakt</h2>
              <p>
                Masz historię, którą chcesz się podzielić? A może masz pytania dotyczące naszej misji?
                Napisz do nas: <a href="mailto:kontakt@flystories.info" className="text-sky-600 hover:underline">kontakt@flystories.info</a>
              </p>
            </div>
          </div>
        </main>
        
        <footer className="bg-slate-900 text-slate-300 py-8 mt-12">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm">© {new Date().getFullYear()} FlyStories.info. Wszystkie prawa zastrzeżone.</p>
          </div>
        </footer>
      </div>
    </>
  );
}