import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Heart, Users, Globe, Award, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Pasión por los Viajes",
      description:
        "Creemos que cada viaje es una oportunidad única de descubrir, aprender y crear recuerdos inolvidables.",
    },
    {
      icon: Users,
      title: "Experiencia Personalizada",
      description:
        "Cada viajero es único. Por eso ofrecemos paquetes completamente personalizables a tus necesidades y preferencias.",
    },
    {
      icon: Globe,
      title: "Destinos Únicos",
      description:
        "Explora lugares increíbles alrededor del mundo, desde playas paradisíacas hasta montañas majestuosas.",
    },
    {
      icon: Award,
      title: "Calidad Garantizada",
      description:
        "Trabajamos solo con proveedores verificados para asegurar la mejor experiencia en cada destino.",
    },
  ];

  const team = [
    {
      name: "Equipo TuristApp",
      role: "Especialistas en Viajes",
      description:
        "Nuestro equipo está compuesto por expertos en turismo y tecnología, dedicados a hacer de tu experiencia de viaje algo extraordinario.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-16"
          >
            {/* Hero Section */}
            <div className="text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Sobre <span className="bg-gradient-hero bg-clip-text text-transparent">TuristApp</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Tu compañero de confianza para descubrir el mundo. Hacemos que
                planificar tu viaje perfecto sea simple, seguro y emocionante.
              </p>
            </div>

            {/* Mission Section */}
            <Card className="p-8 md:p-12">
              <div className="max-w-3xl mx-auto text-center space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">Nuestra Misión</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  En TuristApp, nos dedicamos a democratizar el acceso a
                  experiencias de viaje excepcionales. Creemos que todos merecen
                  la oportunidad de explorar el mundo, y nuestro objetivo es
                  hacer que la planificación de viajes sea accesible, personalizada
                  y emocionante para cada viajero.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Combinamos tecnología de vanguardia con un servicio al cliente
                  excepcional para ofrecerte la mejor experiencia de reserva
                  turística en línea.
                </p>
              </div>
            </Card>

            {/* Values Section */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                Nuestros Valores
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="p-6 h-full hover:shadow-hover transition-shadow">
                      <div className="bg-gradient-hero p-3 rounded-lg w-fit mb-4">
                        <value.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Team Section */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                Nuestro Equipo
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {team.map((member, index) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="p-6">
                      <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                      <p className="text-primary font-semibold mb-4">{member.role}</p>
                      <p className="text-muted-foreground">{member.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Contact Section */}
            <Card className="p-8 md:p-12 bg-gradient-hero text-white">
              <div className="max-w-3xl mx-auto text-center space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">¿Tienes Preguntas?</h2>
                <p className="text-lg text-white/90">
                  Estamos aquí para ayudarte. Contáctanos y te responderemos lo
                  antes posible.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <div className="flex items-center gap-2">
                    <Mail className="h-5 w-5" />
                    <span>soporte@turistapp.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    <span>+52 800 123 4567</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    <span>México</span>
                  </div>
                </div>
                <div className="pt-6">
                  <Link to="/destinations">
                    <Button
                      size="lg"
                      className="bg-white text-primary hover:bg-white/90"
                    >
                      Explorar Destinos
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <Card className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">10K+</div>
                <div className="text-muted-foreground">Viajeros Felices</div>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Destinos</div>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">Países</div>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">4.9</div>
                <div className="text-muted-foreground">Calificación</div>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;



