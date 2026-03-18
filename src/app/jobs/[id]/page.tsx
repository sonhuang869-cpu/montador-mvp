'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import MobileLayout from '@/components/layout/MobileLayout';
import {
  ChevronLeftIcon,
  MapPinIcon,
  ClockIcon,
  PhoneIcon,
  NavigationIcon,
  PlayIcon,
  CheckCircleIcon,
  CameraIcon,
} from '@/components/icons';
import { jobs } from '@/data/mockData';

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params.id as string;
  const job = jobs.find(j => j.id === jobId);

  const [status, setStatus] = useState(job?.status || 'pendente');

  if (!job) {
    return (
      <MobileLayout hideNav>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-slate-500 mb-4">Serviço não encontrado</p>
            <Link href="/jobs" className="text-primary-600 font-medium">
              Voltar para serviços
            </Link>
          </div>
        </div>
      </MobileLayout>
    );
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };

  const handleStartService = () => {
    setStatus('em_andamento');
  };

  const handleCompleteService = () => {
    router.push(`/jobs/${jobId}/validation`);
  };

  const statusStyles: Record<string, string> = {
    pendente: 'status-badge status-pending',
    em_andamento: 'status-badge status-active',
    concluido: 'status-badge status-completed',
    validado: 'status-badge status-validated',
    pago: 'status-badge bg-green-100 text-green-700',
  };

  const statusLabels: Record<string, string> = {
    pendente: 'Pendente',
    em_andamento: 'Em Andamento',
    concluido: 'Concluído',
    validado: 'Validado',
    pago: 'Pago',
  };

  return (
    <MobileLayout hideNav>
      {/* Header */}
      <header className="bg-white px-4 pt-12 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => router.back()} className="p-2 -ml-2 hover:bg-slate-100 rounded-full">
            <ChevronLeftIcon className="w-6 h-6 text-slate-600" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-slate-800">{job.cliente}</h1>
            <p className="text-sm text-slate-500">{job.id}</p>
          </div>
          <span className={statusStyles[status]}>
            {statusLabels[status]}
          </span>
        </div>
      </header>

      <div className="px-4 py-4 space-y-4">
        {/* Service Type Card */}
        <div className="card">
          <h2 className="font-semibold text-slate-800 mb-2">{job.tipoServico}</h2>
          <p className="text-slate-600 text-sm">{job.descricao}</p>
        </div>

        {/* Date & Location */}
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-3">Data e Local</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <ClockIcon className="w-5 h-5 text-primary-600 mt-0.5" />
              <div>
                <p className="font-medium text-slate-700">{formatDate(job.data)}</p>
                <p className="text-sm text-slate-500">Horário: {job.horario}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPinIcon className="w-5 h-5 text-primary-600 mt-0.5" />
              <div>
                <p className="font-medium text-slate-700">{job.endereco}</p>
                <p className="text-sm text-slate-500">{job.bairro}, {job.cidade}</p>
              </div>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <a
              href={`tel:${job.telefone.replace(/\D/g, '')}`}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-slate-100 rounded-xl text-slate-700 font-medium"
            >
              <PhoneIcon className="w-5 h-5" />
              Ligar
            </a>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(job.endereco + ', ' + job.cidade)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary-100 rounded-xl text-primary-700 font-medium"
            >
              <NavigationIcon className="w-5 h-5" />
              Navegar
            </a>
          </div>
        </div>

        {/* Items */}
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-3">Itens para Montagem</h3>
          <div className="space-y-2">
            {job.itens.map((item, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-slate-100 last:border-0">
                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                  <span className="text-primary-600 font-semibold text-sm">{i + 1}</span>
                </div>
                <span className="text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Observations */}
        {job.observacoes && (
          <div className="card border-l-4 border-yellow-400">
            <h3 className="font-semibold text-slate-800 mb-2">Observações</h3>
            <p className="text-slate-600 text-sm">{job.observacoes}</p>
          </div>
        )}

        {/* Value */}
        <div className="card bg-gradient-primary text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Valor do Serviço</p>
              <p className="text-2xl font-bold">
                R$ {job.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>

        {/* Photos (if completed) */}
        {job.fotos && job.fotos.length > 0 && (
          <div className="card">
            <h3 className="font-semibold text-slate-800 mb-3">Fotos do Serviço</h3>
            <div className="grid grid-cols-3 gap-2">
              {job.fotos.map((foto, i) => (
                <div key={i} className="aspect-square bg-slate-200 rounded-lg flex items-center justify-center">
                  <CameraIcon className="w-8 h-8 text-slate-400" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action Button */}
      {(status === 'pendente' || status === 'em_andamento') && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 safe-bottom">
          {status === 'pendente' ? (
            <button onClick={handleStartService} className="btn-primary w-full flex items-center justify-center gap-2">
              <PlayIcon className="w-5 h-5" />
              Iniciar Serviço
            </button>
          ) : (
            <button onClick={handleCompleteService} className="btn-secondary w-full flex items-center justify-center gap-2">
              <CheckCircleIcon className="w-5 h-5" />
              Concluir e Validar
            </button>
          )}
        </div>
      )}
    </MobileLayout>
  );
}
