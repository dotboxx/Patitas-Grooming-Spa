import Image from "next/image";
import { Heart, ShieldCheck, Sparkles, Star } from "lucide-react";

export default function SobreNosotrosPage() {
  return (
    <div className="bg-white min-h-screen pt-12 pb-24">
      {/* Hero Section */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-foreground mb-8">
              La Historia de <span className="text-primary block mt-2">Patitas Spa</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              Nacimos en 2024 con una misión simple pero poderosa: transformar la experiencia del grooming en un verdadero día de spa, libre de estrés y lleno de amor.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Ubicados en el corazón de Quito, hemos construido un santuario donde cada baño, corte y mimo se realiza con los más altos estándares de calidad y empatía hacia los animales.
            </p>
          </div>
          <div className="relative h-[600px] w-full rounded-[3rem] overflow-hidden shadow-2xl">
            <Image 
              src="/images/hero_clinic_interior_1781200942499.png" 
              alt="Instalaciones de Patitas Grooming Spa" 
              fill 
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Pilares */}
      <section className="bg-primary/5 py-24 px-6 md:px-12 mb-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-foreground mb-16">Nuestros Pilares</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-primary/10 text-center">
              <div className="bg-primary w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-xl shadow-primary/30">
                <Heart size={36} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Empatía Animal</h3>
              <p className="text-gray-600">Entendemos sus miedos y respetamos sus tiempos. No forzamos, convencemos con amor.</p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-primary/10 text-center">
              <div className="bg-secondary w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-xl shadow-secondary/30">
                <ShieldCheck size={36} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Seguridad Total</h3>
              <p className="text-gray-600">Quirófanos de estética higienizados, herramientas esterilizadas y monitoreo constante.</p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-primary/10 text-center">
              <div className="bg-accent w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-yellow-700 shadow-xl shadow-accent/30">
                <Sparkles size={36} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Cosmética Premium</h3>
              <p className="text-gray-600">Productos hipoalergénicos orgánicos que protegen el manto y la piel de tu mascota.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Equipo */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-foreground mb-6">Conoce a los Expertos</h2>
        <p className="text-xl text-gray-500 mb-16 max-w-3xl mx-auto">Estilistas caninos y felinos certificados internacionalmente.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 justify-center">
          {/* Team Member */}
          <div className="group">
            <div className="relative h-96 w-full rounded-3xl overflow-hidden shadow-xl mb-6">
              <Image 
                src="/images/team_member_1781200973872.png" 
                alt="Andrea - Master Groomer" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h3 className="text-2xl font-bold text-foreground">Andrea Velasco</h3>
            <p className="text-primary font-medium mb-3">Master Groomer</p>
            <div className="flex justify-center text-accent">
              <Star fill="currentColor" size={16} />
              <Star fill="currentColor" size={16} />
              <Star fill="currentColor" size={16} />
              <Star fill="currentColor" size={16} />
              <Star fill="currentColor" size={16} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
