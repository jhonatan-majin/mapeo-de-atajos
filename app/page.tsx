import { Download, ShieldCheck, Camera, HardDrive } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-blue-700 to-indigo-800 py-20 px-6 text-center text-white">
        <h1 className="text-5xl font-extrabold mb-4 tracking-tight">
          Mapeo de Atajos
        </h1>
        <p className="text-xl max-w-2xl mx-auto opacity-90">
          Captura dual discreta y segura activada por botones físicos. Diseñado
          para situaciones de emergencia y persistencia total de datos.
        </p>
        <div className="mt-10">
          <a
            href="https://drive.google.com/file/d/1TTLZSJ70j5qRYoPwLLCfSGU1OL5Jv2Wt/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-all flex items-center justify-center gap-2 w-max mx-auto"
            download
          >
            <Download size={24} />
            Descargar APK (v1.0.0)
          </a>
        </div>
      </header>

      {/* Características Técnicas */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <div className="text-blue-600 mb-4">
            <Camera size={40} />
          </div>
          <h3 className="text-xl font-bold mb-2">Grabación Dual</h3>
          <p className="text-gray-600">
            Captura simultánea de cámara frontal y trasera en archivos
            independientes (.ts).
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <div className="text-indigo-600 mb-4">
            <HardDrive size={40} />
          </div>
          <h3 className="text-xl font-bold mb-2">Persistencia Total</h3>
          <p className="text-gray-600">
            Uso de formato MPEG-TS para evitar archivos corruptos si el móvil se
            apaga.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <div className="text-orange-500 mb-4">
            <ShieldCheck size={40} />
          </div>
          <h3 className="text-xl font-bold mb-2">Accesibilidad</h3>
          <p className="text-gray-600">
            Detección inteligente de pulsaciones largas o dobles con la pantalla
            apagada.
          </p>
        </div>
      </section>

      {/* Resumen del Stack Tecnológico */}
      <section className="bg-gray-100 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Arquitectura del Proyecto
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="font-semibold text-gray-700">Lenguaje:</span>
              <span className="text-gray-600">Kotlin (Android Jetpack)</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="font-semibold text-gray-700">Cámara:</span>
              <span className="text-gray-600">
                CameraX API & Concurrent Cameras
              </span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="font-semibold text-gray-700">Servicios:</span>
              <span className="text-gray-600">
                Foreground Service & Accessibility Service
              </span>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-10 text-center text-gray-500 text-sm">
        © 2026 Mapeo de Atajos - Proyecto Código Abierto
      </footer>
    </div>
  );
}
