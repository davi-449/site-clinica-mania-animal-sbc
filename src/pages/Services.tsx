import { CheckCircle2, Heart, Shield, FlaskConical, Scissors, Stethoscope } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Consultas Gerais',
      desc: 'Check-ups completos para monitorar a saúde do seu pet em todas as fases da vida.',
      icon: Stethoscope,
      items: ['Exame físico detalhado', 'Orientação nutricional', 'Acompanhamento preventivo']
    },
    {
      title: 'Vacinação',
      desc: 'Proteção contra as principais doenças virais e bacterianas com vacinas de alta qualidade.',
      icon: Shield,
      items: ['Protocolo V10/V8', 'Gripe e Giárdia', 'Raiva']
    },
    {
      title: 'Cirurgias',
      desc: 'Centro cirúrgico equipado para procedimentos eletivos e de urgência com máxima segurança.',
      icon: Heart,
      items: ['Castração', 'Cirurgias ortopédicas', 'Procedimentos de tecidos moles']
    },
    {
      title: 'Exames Laboratoriais',
      desc: 'Diagnósticos precisos realizados em parceria com os melhores laboratórios.',
      icon: FlaskConical,
      items: ['Exames de sangue', 'Ultrassonografia', 'Radiografia']
    },
    {
      title: 'Estética e Bem-estar',
      desc: 'Cuidados com a higiene e aparência para manter seu pet sempre limpo e saudável.',
      icon: Scissors,
      items: ['Banho e Tosa especializado', 'Limpeza de ouvidos', 'Corte de unhas']
    },
    {
      title: 'Atendimento Especializado',
      desc: 'Especialistas prontos para lidar com casos complexos e específicos.',
      icon: CheckCircle2,
      items: ['Cardiologia', 'Dermatologia', 'Odontologia']
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="container">
        <div className="text-center mb-20 space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-primary">Nossos Serviços</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Oferecemos excelência em medicina veterinária com equipamentos modernos e uma equipe altamente qualificada para atender todas as necessidades do seu animal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <service.icon className="h-8 w-8 text-primary group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{service.desc}</p>
              <ul className="space-y-3">
                {service.items.map((item, j) => (
                  <li key={j} className="flex items-center text-sm font-medium">
                    <CheckCircle2 className="h-4 w-4 text-secondary mr-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-primary rounded-[40px] p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-6">Precisa de um serviço específico?</h2>
          <p className="text-xl opacity-90 mb-8">Nossa equipe está pronta para tirar suas dúvidas e orientar sobre o melhor tratamento.</p>
          <a
            href="https://wa.me/551143357480"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-secondary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-secondary/90 transition-all shadow-lg"
          >
            Consultar via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;
