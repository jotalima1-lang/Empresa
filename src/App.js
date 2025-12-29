import React, { useState } from 'react';
import '@/App.css';
import { ArrowRight, Code, Globe, Headphones, CheckCircle2, MessageCircle, Mail, Phone, Menu, X, ArrowUpRight, Briefcase, Info, PhoneCall } from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulação de envio - em produção, integrar com backend
    alert('Mensagem enviada! Entraremos em contato em breve.');
    setFormData({ name: '', email: '', message: '' });
  };

  const whatsappNumber = '5581988577035';
  const whatsappMessage = encodeURIComponent('Olá! Gostaria de saber mais sobre os serviços da Zeniteq.');

  return (
    <div className="min-h-screen bg-white">
      {/* HEADER FIXO */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-sm z-50" data-testid="header">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center" data-testid="logo-container">
              <img 
                src="/zeniteq-logo.png" 
                alt="Zeniteq Logo" 
                className="h-12 w-auto"
                data-testid="zeniteq-logo"
              />
            </div>

            {/* Menu Desktop */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('servicos')} 
                className="text-gray-700 hover:text-purple-600 transition-colors p-2 rounded-lg hover:bg-purple-50" 
                data-testid="nav-servicos"
                title="Serviços"
              >
                <Briefcase size={22} />
              </button>
              <button 
                onClick={() => scrollToSection('sobre')} 
                className="text-gray-700 hover:text-purple-600 transition-colors p-2 rounded-lg hover:bg-purple-50" 
                data-testid="nav-sobre"
                title="Sobre"
              >
                <Info size={22} />
              </button>
              <button 
                onClick={() => scrollToSection('contato')} 
                className="text-gray-700 hover:text-purple-600 transition-colors p-2 rounded-lg hover:bg-purple-50" 
                data-testid="nav-contato"
                title="Contato"
              >
                <PhoneCall size={22} />
              </button>
              <button 
                onClick={() => scrollToSection('contato')} 
                className="bg-gradient-to-r from-purple-600 to-green-500 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                data-testid="cta-header"
              >
                Solicitar Orçamento
              </button>
            </div>

            {/* Menu Mobile Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="md:hidden text-gray-700"
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Menu Mobile */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-3" data-testid="mobile-menu">
              <button onClick={() => scrollToSection('servicos')} className="flex items-center gap-3 w-full text-left text-gray-700 hover:text-purple-600 py-2">
                <Briefcase size={20} />
                <span>Serviços</span>
              </button>
              <button onClick={() => scrollToSection('sobre')} className="flex items-center gap-3 w-full text-left text-gray-700 hover:text-purple-600 py-2">
                <Info size={20} />
                <span>Sobre</span>
              </button>
              <button onClick={() => scrollToSection('contato')} className="flex items-center gap-3 w-full text-left text-gray-700 hover:text-purple-600 py-2">
                <PhoneCall size={20} />
                <span>Contato</span>
              </button>
              <button 
                onClick={() => scrollToSection('contato')} 
                className="w-full bg-gradient-to-r from-purple-600 to-green-500 text-white px-6 py-3 rounded-lg font-semibold mt-2"
              >
                Solicitar Orçamento
              </button>
            </div>
          )}
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-white to-green-50" data-testid="hero-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Conteúdo */}
            <div className="space-y-8">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight" data-testid="hero-title">
                Tecnologia que <span className="bg-gradient-to-r from-purple-600 to-green-500 bg-clip-text text-transparent">Impulsiona</span> o Seu Negócio
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed" data-testid="hero-subtitle">
                Suporte técnico, desenvolvimento de sistemas e criação de sites para empresas que querem crescer sem se preocupar com problemas tecnológicos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => scrollToSection('contato')} 
                  className="bg-gradient-to-r from-purple-600 to-green-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                  data-testid="hero-cta-primary"
                >
                  Solicitar Orçamento Gratuito
                  <ArrowRight size={20} />
                </button>
                <a 
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-green-500 text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition-all duration-300 flex items-center justify-center gap-2"
                  data-testid="hero-cta-whatsapp"
                >
                  <MessageCircle size={20} />
                  Falar no WhatsApp
                </a>
              </div>
            </div>

            {/* Ilustração */}
            <div className="relative" data-testid="hero-illustration">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-green-400 rounded-3xl blur-3xl opacity-20 animate-pulse"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8">
                <img 
                  src="/zeniteq-logo.png" 
                  alt="Zeniteq Tecnologia" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="py-20 px-4 sm:px-6 lg:px-8 bg-white" data-testid="services-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" data-testid="services-title">
              Nossos Serviços
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Soluções tecnológicas completas para impulsionar seu negócio
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Suporte de TI */}
            <div className="group bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl border-2 border-transparent hover:border-purple-500 hover:shadow-xl transition-all duration-300" data-testid="service-card-suporte">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Headphones className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Suporte de TI</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Atendimento técnico ágil e eficiente para sua empresa focar no que realmente importa: crescer.
              </p>
              <button className="text-purple-600 font-semibold flex items-center gap-2 hover:gap-4 transition-all" data-testid="service-link-suporte">
                Saiba mais
                <ArrowUpRight size={18} />
              </button>
            </div>

            {/* Desenvolvimento de Sistemas */}
            <div className="group bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border-2 border-transparent hover:border-green-500 hover:shadow-xl transition-all duration-300" data-testid="service-card-sistemas">
              <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-green-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Code className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Desenvolvimento de Sistemas</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Soluções personalizadas que automatizam processos e aumentam a produtividade do seu time.
              </p>
              <button className="text-green-600 font-semibold flex items-center gap-2 hover:gap-4 transition-all" data-testid="service-link-sistemas">
                Ver soluções
                <ArrowUpRight size={18} />
              </button>
            </div>

            {/* Criação de Sites */}
            <div className="group bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl border-2 border-transparent hover:border-purple-500 hover:shadow-xl transition-all duration-300" data-testid="service-card-sites">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-green-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Globe className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Criação de Sites</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Presença digital profissional que gera credibilidade e atrai mais clientes para o seu negócio.
              </p>
              <button className="text-purple-600 font-semibold flex items-center gap-2 hover:gap-4 transition-all" data-testid="service-link-sites">
                Ver portfólio
                <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* POR QUE ZENITEQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white" data-testid="benefits-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" data-testid="benefits-title">
              Por Que Escolher a Zeniteq?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Somos mais que fornecedores, somos parceiros do seu crescimento
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Benefício 1 */}
            <div className="text-center space-y-4" data-testid="benefit-card-1">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-400 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="text-white" size={40} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Suporte Ágil</h3>
              <p className="text-gray-600">
                Resolvemos seus problemas técnicos com rapidez e eficiência
              </p>
            </div>

            {/* Benefício 2 */}
            <div className="text-center space-y-4" data-testid="benefit-card-2">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-400 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="text-white" size={40} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Soluções Sob Medida</h3>
              <p className="text-gray-600">
                Cada empresa é única. Criamos tecnologia personalizada para você
              </p>
            </div>

            {/* Benefício 3 */}
            <div className="text-center space-y-4" data-testid="benefit-card-3">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-400 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="text-white" size={40} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Tecnologia Moderna</h3>
              <p className="text-gray-600">
                Usamos as melhores ferramentas e práticas do mercado
              </p>
            </div>

            {/* Benefício 4 */}
            <div className="text-center space-y-4" data-testid="benefit-card-4">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-400 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="text-white" size={40} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Parceria de Longo Prazo</h3>
              <p className="text-gray-600">
                Não somos apenas fornecedores, somos parceiros do seu crescimento
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROVA SOCIAL */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-green-500 text-white" data-testid="social-proof-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div data-testid="stat-empresas">
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-xl opacity-90">Empresas Atendidas</div>
            </div>
            <div data-testid="stat-satisfacao">
              <div className="text-5xl font-bold mb-2">95%</div>
              <div className="text-xl opacity-90">Satisfação dos Clientes</div>
            </div>
            <div data-testid="stat-projetos">
              <div className="text-5xl font-bold mb-2">100+</div>
              <div className="text-xl opacity-90">Projetos Entregues</div>
            </div>
          </div>

          <div className="mt-16 bg-white/10 backdrop-blur-lg rounded-2xl p-8" data-testid="testimonial-card">
            <p className="text-xl italic mb-4">
              "A Zeniteq transformou nossa operação. O suporte é rápido e os sistemas desenvolvidos aumentaram nossa produtividade em 40%. Recomendo!"
            </p>
            <p className="font-semibold">— João Silva, CEO da TechStart</p>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="py-20 px-4 sm:px-6 lg:px-8 bg-white" data-testid="about-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="about-title">
                Sobre a Zeniteq
              </h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  A <strong className="text-gray-900">Zeniteq</strong> é uma empresa especializada em soluções tecnológicas para empresas que desejam crescer sem se preocupar com problemas técnicos.
                </p>
                <p>
                  Atuamos como <strong className="text-gray-900">parceiros de TI</strong>, oferecendo suporte técnico ágil, desenvolvimento de sistemas personalizados e criação de sites profissionais.
                </p>
                <p>
                  Nossa missão é <strong className="text-purple-600">impulsionar o crescimento dos nossos clientes</strong> através de tecnologia moderna, eficiente e acessível.
                </p>
                <p>
                  Com experiência em diversos setores, combinamos conhecimento técnico com visão de negócio para entregar soluções que realmente fazem a diferença.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-green-400 rounded-3xl blur-2xl opacity-20"></div>
              <div className="relative bg-gradient-to-br from-purple-50 to-green-50 rounded-3xl p-12 text-center">
                <img 
                  src="/zeniteq-logo.png" 
                  alt="Zeniteq" 
                  className="w-48 h-auto mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Nossa Missão</h3>
                <p className="text-gray-600 text-lg">
                  Transformar desafios tecnológicos em oportunidades de crescimento
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white" data-testid="contact-section">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" data-testid="contact-title">
              Entre em Contato
            </h2>
            <p className="text-xl text-gray-600">
              Vamos conversar sobre como podemos ajudar seu negócio a crescer
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nome</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="Seu nome completo"
                  data-testid="contact-input-name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">E-mail</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="seu@email.com"
                  data-testid="contact-input-email"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Mensagem</label>
                <textarea 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows="5"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="Conte-nos sobre seu projeto..."
                  data-testid="contact-input-message"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-green-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                data-testid="contact-submit-button"
              >
                Enviar Mensagem
              </button>
            </form>

            <div className="mt-8 pt-8 border-t-2 border-gray-100">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 text-gray-600 hover:text-green-600 transition-colors" data-testid="contact-whatsapp">
                  <MessageCircle size={24} />
                  <span className="text-sm font-medium">WhatsApp</span>
                </a>
                <a href="mailto:josuelimasilva24@gmail.com" className="flex flex-col items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors" data-testid="contact-email">
                  <Mail size={24} />
                  <span className="text-sm font-medium">E-mail</span>
                </a>
                <a href="tel:+5581988577035" className="flex flex-col items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors" data-testid="contact-phone">
                  <Phone size={24} />
                  <span className="text-sm font-medium">Telefone</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8" data-testid="footer">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center mb-4">
                <img src="/zeniteq-logo.png" alt="Zeniteq" className="h-12 w-auto" />
              </div>
              <p className="text-gray-400">
                Tecnologia que impulsiona o seu negócio
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-4">Links Rápidos</h3>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('servicos')} className="block text-gray-400 hover:text-white transition-colors">
                  Serviços
                </button>
                <button onClick={() => scrollToSection('sobre')} className="block text-gray-400 hover:text-white transition-colors">
                  Sobre
                </button>
                <button onClick={() => scrollToSection('contato')} className="block text-gray-400 hover:text-white transition-colors">
                  Contato
                </button>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4">Contato</h3>
              <div className="space-y-2 text-gray-400">
                <p>josuelimasilva24@gmail.com</p>
                <p>(81) 98857-7035</p>
                <a href="https://www.linkedin.com/in/josué-de-lima-silva-a20013311" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Zeniteq. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;