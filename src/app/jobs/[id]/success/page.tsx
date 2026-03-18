'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import MobileLayout from '@/components/layout/MobileLayout';
import { CheckCircleIcon, ChevronRightIcon } from '@/components/icons';
import { jobs } from '@/data/mockData';

export default function SuccessPage() {
  const params = useParams();
  const jobId = params.id as string;
  const job = jobs.find(j => j.id === jobId);

  return (
    <MobileLayout hideNav>
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
        {/* Success Animation */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-green-500/20 rounded-full animate-ping"></div>
          <div className="relative w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircleIcon className="w-16 h-16 text-green-500" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          Serviço Enviado!
        </h1>
        <p className="text-slate-600 mb-8 max-w-sm">
          O serviço foi concluído e enviado para validação. Você será notificado quando o pagamento for liberado.
        </p>

        {job && (
          <div className="card w-full max-w-sm mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500">Cliente</span>
              <span className="font-medium text-slate-800">{job.cliente}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500">Serviço</span>
              <span className="font-medium text-slate-800">{job.tipoServico}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-slate-500">Valor</span>
              <span className="font-bold text-green-600">
                R$ {job.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        )}

        <div className="space-y-3 w-full max-w-sm">
          <Link href="/jobs" className="btn-primary w-full flex items-center justify-center gap-2">
            Ver Meus Serviços
            <ChevronRightIcon className="w-5 h-5" />
          </Link>
          <Link href="/dashboard" className="btn-outline w-full">
            Voltar ao Início
          </Link>
        </div>

        {/* Next Steps */}
        <div className="mt-12 w-full max-w-sm">
          <h3 className="font-semibold text-slate-800 mb-4">Próximos Passos</h3>
          <div className="space-y-3">
            {[
              { step: '1', title: 'Validação', desc: 'Sistema analisa as fotos e checklist' },
              { step: '2', title: 'Aprovação', desc: 'Cliente confirma a conclusão' },
              { step: '3', title: 'Pagamento', desc: 'Valor liberado em até 24h' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-bold text-sm">{item.step}</span>
                </div>
                <div className="text-left">
                  <p className="font-medium text-slate-700 text-sm">{item.title}</p>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
