import { Star, Heart, Award, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-primary">Paixão por Animais, Compromisso com a Vida</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Fundada em São Bernardo do Campo, a Clínica Mania Animal nasceu do sonho de oferecer um atendimento veterinário que combina alta tecnologia com o calor humano e o respeito aos animais.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ao longo dos anos, nos tornamos referência na região do Rudge Ramos, construindo uma comunidade de tutores que buscam o melhor para seus companheiros.
            </p>
            <div className="flex items-center space-x-4 p-6 bg-slate-50 rounded-2xl">
              <div className="text-4xl font-extrabold text-primary">10+</div>
              <div className="text-sm font-medium text-muted-foreground">Anos de Experiência<br />Cuidando de Pets em SBC</div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97"
              alt="Equipe veterinária"
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { title: 'Excelência Médica', desc: 'Investimos constantemente em atualização e novos equipamentos.', icon: Award },
              { title: 'Amor Incondicional', desc: 'Tratamos cada animal como se fosse nosso próprio pet.', icon: Heart },
              { title: 'Transparência', desc: 'Clareza total em diagnósticos e orçamentos para os tutores.', icon: Users },
            ].map((value, i) => (
              <div key={i} className="space-y-4">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm text-primary">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold">{value.title}</h3>
                <p className="text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (Placeholder for the 4.8/5 rating) */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-8 w-8 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <h2 className="text-3xl font-bold mb-4">O Que Nossos Clientes Dizem</h2>
            <p className="text-muted-foreground text-lg">Média de 4.8 estrelas baseada em 469 avaliações no Google</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 border rounded-3xl bg-slate-50/50 italic text-muted-foreground relative">
              "Atendimento impecável! O carinho que tratam nossos pets é emocionante. Recomendo a todos em SBC."
              <p className="mt-4 font-bold text-foreground not-italic">- Maria Silva</p>
            </div>
            <div className="p-8 border rounded-3xl bg-slate-50/50 italic text-muted-foreground relative">
              "A melhor clínica veterinária da região. Dr. e equipe são muito atenciosos e competentes."
              <p className="mt-4 font-bold text-foreground not-italic">- João Pereira</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
