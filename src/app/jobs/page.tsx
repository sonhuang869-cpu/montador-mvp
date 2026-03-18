'use client';

import { useState } from 'react';
import Link from 'next/link';
import MobileLayout from '@/components/layout/MobileLayout';
import { ClockIcon, MapPinIcon, ChevronRightIcon } from '@/components/icons';
import { jobs, Job } from '@/data/mockData';

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'pendente', label: 'Pendentes' },
  { value: 'em_andamento', label: 'Em Andamento' },
  { value: 'concluido', label: 'Concluídos' },
  { value: 'validado', label: 'Validados' },
  { value: 'pago', label: 'Pagos' },
];

export default function JobsPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredJobs = activeFilter === 'all'
    ? jobs
    : jobs.filter(j => j.status === activeFilter);

  return (
    <MobileLayout>
      {/* Header */}
      <header className="bg-white px-4 pt-12 pb-4 border-b border-slate-100">
        <h1 className="text-2xl font-bold text-slate-800">Meus Serviços</h1>
        <p className="text-slate-500">{jobs.length} serviço(s) no total</p>
      </header>

      {/* Filters */}
      <div className="px-4 py-3 bg-white border-b border-slate-100 overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === filter.value
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs List */}
      <div className="px-4 py-4 space-y-3">
        {filteredJobs.length === 0 ? (
          <div className="card text-center py-8">
            <p className="text-slate-500">Nenhum serviço encontrado</p>
          </div>
        ) : (
          filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))
        )}
      </div>
    </MobileLayout>
  );
}

function JobCard({ job }: { job: Job }) {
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

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  return (
    <Link href={`/jobs/${job.id}`} className="card-interactive block">
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="font-semibold text-slate-800">{job.cliente}</p>
          <p className="text-sm text-slate-500">{job.tipoServico}</p>
        </div>
        <span className={statusStyles[job.status]}>
          {statusLabels[job.status]}
        </span>
      </div>

      <p className="text-sm text-slate-600 mb-3">{job.descricao}</p>

      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 mb-3">
        <span className="flex items-center gap-1">
          <ClockIcon className="w-4 h-4" />
          {formatDate(job.data)} às {job.horario}
        </span>
        <span className="flex items-center gap-1">
          <MapPinIcon className="w-4 h-4" />
          {job.bairro}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        {job.itens.slice(0, 3).map((item, i) => (
          <span key={i} className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-full">
            {item}
          </span>
        ))}
        {job.itens.length > 3 && (
          <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-full">
            +{job.itens.length - 3}
          </span>
        )}
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="font-bold text-primary-600">
          R$ {job.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </span>
        <div className="flex items-center gap-1 text-primary-600 text-sm font-medium">
          Ver detalhes
          <ChevronRightIcon className="w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}
