import { ArrowRight, Star, MapPin, Phone, Clock, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden bg-slate-50">
        <div className="container relative z-10 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-primary leading-tight">
              O Melhor Cuidado para o Seu Melhor Amigo em SBC
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-[500px]">
              Na Mania Animal, tratamos seu pet com o carinho, respeito e a excelência que ele merece. Consultas, vacinas e cirurgias com profissionais apaixonados.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/551143357480"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-secondary text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-secondary/90 transition-all shadow-lg hover:shadow-xl"
              >
                Agende uma Consulta
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <Link
                to="/servicos"
                className="inline-flex items-center justify-center bg-white text-primary border-2 border-primary px-8 py-4 rounded-full text-lg font-bold hover:bg-primary/5 transition-all"
              >
                Nossos Serviços
              </Link>
            </div>
          </div>
          <div className="hidden md:block relative h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1583511655826-057005dfb7a7"
              alt="Cachorro amigável sorrindo"
              className="absolute inset-0 w-full h-full object-cover rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Services Summary */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-primary">Nossos Serviços</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Oferecemos uma gama completa de cuidados veterinários para garantir a saúde e felicidade do seu pet.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Consultas', desc: 'Avaliações detalhadas para prevenir e tratar doenças.', icon: Clock },
              { title: 'Vacinas', desc: 'Protocolos vacinais atualizados para proteção total.', icon: CheckCircle2 },
              { title: 'Cirurgias', desc: 'Centro cirúrgico moderno e equipe especializada.', icon: Star },
              { title: 'Exames', desc: 'Diagnóstico rápido e preciso com tecnologia de ponta.', icon: ArrowRight },
            ].map((service, i) => (
              <div key={i} className="p-8 border rounded-2xl hover:border-primary/50 hover:shadow-lg transition-all group">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/servicos" className="text-primary font-bold hover:underline inline-flex items-center">
              Ver todos os serviços <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Us (Social Proof) */}
      <section className="py-20 bg-primary text-white">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full text-sm font-semibold backdrop-blur-sm">
              <Star className="h-4 w-4 text-yellow-400 mr-2 fill-yellow-400" />
              4.8/5 de Avaliações no Google
            </div>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Mais de 460 tutores confiam em nosso trabalho
            </h2>
            <p className="text-lg opacity-90 leading-relaxed">
              Com mais de 469 avaliações positivas, a Clínica Mania Animal SBC é referência em medicina veterinária em São Bernardo do Campo. Nossa missão é oferecer longevidade e bem-estar para seus animais.
            </p>
            <ul className="space-y-4">
              {['Equipe Especializada', 'Atendimento Humanizado', 'Infraestrutura Completa'].map((item, i) => (
                <li key={i} className="flex items-center space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-secondary" />
                  <span className="text-lg font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/sobre"
              className="inline-block bg-white text-primary px-8 py-4 rounded-full font-bold hover:bg-slate-50 transition-all shadow-lg"
            >
              Conheça Nossa História
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def" alt="Veterinário cuidando de gato" className="rounded-2xl h-64 w-full object-cover" />
            <img src="https://images.unsplash.com/photo-1599443015574-be5fe8a05783" alt="Cachorro no exame" className="rounded-2xl h-64 w-full object-cover mt-8" />
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-slate-50">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-primary">Onde Estamos</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-sm">
                  <MapPin className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-bold">Endereço</h4>
                    <p className="text-muted-foreground">Av. Senador Vergueiro, 3507 - Rudge Ramos, São Bernardo do Campo - SP, 09601-000</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-sm">
                  <Phone className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-bold">Telefone</h4>
                    <p className="text-muted-foreground">(11) 4335-7480</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-sm">
                  <Clock className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-bold">Horário de Funcionamento</h4>
                    <p className="text-muted-foreground">Segunda a Sexta: 08:00 - 19:00<br />Sábado: 08:00 - 14:00</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[450px] rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <iframe
                title="Localização da Clínica Mania Animal SBC"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.551!2d-46.535408!3d-23.717775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce415664585f93%3A0xc3f7a1f891b9a9b!2sCl%C3%ADnica%20Veterin%C3%A1ria%20Mania%20Animal!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-secondary text-white text-center">
        <div className="container space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold">Pronto para dar o melhor cuidado ao seu pet?</h2>
          <p className="text-xl opacity-90">Agende agora uma consulta pelo WhatsApp e garanta a saúde do seu amiguinho.</p>
          <a
            href="https://wa.me/551143357480"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-white text-secondary px-12 py-5 rounded-full text-xl font-bold hover:bg-slate-50 transition-all shadow-2xl"
          >
            Falar com a Equipe no WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
