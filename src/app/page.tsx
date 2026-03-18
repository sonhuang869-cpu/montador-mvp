'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircleIcon,
  ChevronRightIcon,
  LogoIcon,
  ToolIcon,
  WalletIcon,
  CameraIcon,
} from '@/components/icons';

export default function LandingPage() {
  const features = [
    {
      icon: <BriefcaseIcon className="w-8 h-8" />,
      title: 'Gestão de Serviços',
      description: 'Visualize e gerencie todos os seus serviços de montagem em um só lugar.',
    },
    {
      icon: <CameraIcon className="w-8 h-8" />,
      title: 'Validação com Fotos',
      description: 'Registre fotos do serviço para validação antes da liberação do pagamento.',
    },
    {
      icon: <WalletIcon className="w-8 h-8" />,
      title: 'Pagamentos Seguros',
      description: 'Receba seus pagamentos após validação automática do serviço.',
    },
    {
      icon: <ToolIcon className="w-8 h-8" />,
      title: 'Fluxo Simples',
      description: 'Interface intuitiva pensada para uso em campo, sem complicações.',
    },
  ];

  const steps = [
    { num: '1', title: 'Receba o serviço', desc: 'Visualize detalhes e aceite' },
    { num: '2', title: 'Execute a montagem', desc: 'Registre fotos do processo' },
    { num: '3', title: 'Valide e conclua', desc: 'Checklist e assinatura do cliente' },
    { num: '4', title: 'Receba o pagamento', desc: 'Valor liberado após validação' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LogoIcon className="w-10 h-10" />
            <span className="text-xl font-bold gradient-text">Montador</span>
          </div>
          <Link href="/dashboard" className="btn-primary text-sm px-4 py-2">
            Acessar App
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 leading-tight mb-6">
              Gerencie suas montagens com{' '}
              <span className="gradient-text">simplicidade</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8">
              MVP mobile-first para montadores de móveis planejados.
              Serviços, validações e pagamentos em um único app.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard" className="btn-primary">
                Começar Agora
              </Link>
              <a href="#como-funciona" className="btn-outline flex items-center justify-center gap-2">
                Como Funciona
                <ChevronRightIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Mobile Preview */}
          <div className="mt-12 relative max-w-sm mx-auto">
            <div className="bg-slate-800 rounded-[2.5rem] p-2 shadow-2xl">
              <div className="bg-slate-900 rounded-[2rem] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=700&fit=crop"
                  alt="App Preview"
                  width={400}
                  height={700}
                  className="w-full"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-gradient-primary">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '500+', label: 'Montadores' },
              { value: '10K+', label: 'Serviços' },
              { value: '98%', label: 'Taxa de Aprovação' },
              { value: '24h', label: 'Pagamento Rápido' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-white/80 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">
            Tudo que você precisa em <span className="gradient-text">um app</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="card text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-600 mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="como-funciona" className="py-16 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">
            Como <span className="gradient-text">funciona</span>
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {step.num}
                </div>
                <h3 className="font-semibold text-slate-800 mb-1">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Validation Focus */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-6">
                Validação <span className="gradient-text">robusta</span> antes do pagamento
              </h2>
              <p className="text-slate-600 mb-6">
                Nosso sistema garante a qualidade do serviço através de um processo
                de validação completo antes de liberar pagamentos.
              </p>
              <ul className="space-y-4">
                {[
                  'Checklist de qualidade obrigatório',
                  'Fotos do serviço concluído',
                  'Assinatura digital do cliente',
                  'Validação automática do sistema',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircleIcon className="w-5 h-5 text-green-500" />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop"
                alt="Furniture Assembly"
                width={600}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-primary">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Pronto para começar?
          </h2>
          <p className="text-white/80 mb-8">
            Acesse o app e gerencie seus serviços de montagem com eficiência.
          </p>
          <Link href="/dashboard" className="inline-flex items-center gap-2 bg-white text-primary-600 font-semibold px-8 py-4 rounded-xl hover:bg-slate-100 transition-colors">
            Acessar o App
            <ChevronRightIcon className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-slate-900">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <LogoIcon className="w-8 h-8" />
            <span className="text-white font-semibold">Montador MVP</span>
          </div>
          <p className="text-slate-400 text-sm">
            &copy; 2026 Montador MVP. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

const BriefcaseIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);
