import { setStaticParamsLocale } from 'next-international/server';
import Dashboard from '@/components/layout/Dashboard';
import Footer from '@/components/layout/Footer';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setStaticParamsLocale(locale);

  return (
    <div className="min-h-screen bg-gray-900 relative">
      {/* Container lateral esquerdo - gradiente suave da cor dos componentes para preto */}
      <div className="fixed left-0 top-0 bottom-0 w-[calc((100vw-72rem)/2+4rem)] pointer-events-none z-0" style={{backgroundImage: 'linear-gradient(to left, rgb(17 24 39) 0%, rgb(15 20 32) 20%, rgb(12 16 26) 40%, rgb(8 12 20) 60%, rgb(4 8 14) 80%, rgb(0 0 0) 100%)'}}></div>

      {/* Container lateral direito - gradiente suave da cor dos componentes para preto */}
      <div className="fixed right-0 top-0 bottom-0 w-[calc((100vw-72rem)/2+4rem)] pointer-events-none z-0" style={{backgroundImage: 'linear-gradient(to right, rgb(17 24 39) 0%, rgb(15 20 32) 20%, rgb(12 16 26) 40%, rgb(8 12 20) 60%, rgb(4 8 14) 80%, rgb(0 0 0) 100%)'}}></div>

      {/* Container central APENAS com os componentes - SEM fundo próprio */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Componente Dashboard com tudo integrado */}
        <div className="mb-12">
          <Dashboard locale={locale} />
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}