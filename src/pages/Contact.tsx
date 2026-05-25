import { Mail, Phone, MapPin, Instagram, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="container">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-primary">Fale Conosco</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estamos prontos para atender você e seu pet. Escolha o canal de sua preferência ou visite-nos em nossa unidade.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-6">
              <a
                href="https://wa.me/551143357480"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-6 p-8 bg-white rounded-[32px] shadow-sm hover:shadow-md transition-all border border-slate-100 group"
              >
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                  <MessageCircle className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">WhatsApp</h3>
                  <p className="text-muted-foreground">(11) 4335-7480</p>
                </div>
              </a>

              <div className="flex items-center space-x-6 p-8 bg-white rounded-[32px] shadow-sm border border-slate-100">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <Phone className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Telefone</h3>
                  <p className="text-muted-foreground">(11) 4335-7480</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 p-8 bg-white rounded-[32px] shadow-sm border border-slate-100">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <Mail className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">E-mail</h3>
                  <p className="text-muted-foreground">contato@maniaanimal.com.br</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 p-8 bg-white rounded-[32px] shadow-sm border border-slate-100">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <MapPin className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Endereço</h3>
                  <p className="text-muted-foreground">Av. Senador Vergueiro, 3507, SBC - SP</p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-primary rounded-[32px] text-white">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Instagram className="mr-2" /> Siga nosso Instagram
              </h3>
              <p className="opacity-90 mb-6">Acompanhe dicas de saúde pet, novidades e o dia a dia da nossa clínica.</p>
              <a
                href="#"
                className="inline-block bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-slate-50 transition-all"
              >
                @maniaanimalsbc
              </a>
            </div>
          </div>

          {/* Contact Form Placeholder / Business Info */}
          <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold mb-8 text-primary text-center">Horários de Atendimento</h2>
            <div className="space-y-6">
              {[
                { day: 'Segunda-feira', hours: '08:00 - 19:00' },
                { day: 'Terça-feira', hours: '08:00 - 19:00' },
                { day: 'Quarta-feira', hours: '08:00 - 19:00' },
                { day: 'Quinta-feira', hours: '08:00 - 19:00' },
                { day: 'Sexta-feira', hours: '08:00 - 19:00' },
                { day: 'Sábado', hours: '08:00 - 14:00' },
                { day: 'Domingo', hours: 'Fechado' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center border-b pb-4 border-slate-50 last:border-0 last:pb-0">
                  <span className="font-medium">{item.day}</span>
                  <span className="text-muted-foreground font-semibold">{item.hours}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 p-6 bg-secondary/10 rounded-2xl text-secondary-foreground text-center">
              <p className="font-bold italic">"Trabalhamos com agendamento prévio para garantir o melhor atendimento ao seu pet."</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
