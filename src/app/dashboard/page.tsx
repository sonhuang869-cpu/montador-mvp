'use client';

import Link from 'next/link';
import MobileLayout from '@/components/layout/MobileLayout';
import {
  BriefcaseIcon,
  WalletIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  ClockIcon,
  MapPinIcon,
  BellIcon,
} from '@/components/icons';
import { jobs, dashboardStats, userProfile } from '@/data/mockData';

export default function DashboardPage() {
  const todayJobs = jobs.filter(j => j.data === '2026-03-18');
  const pendingValidation = jobs.filter(j => j.status === 'concluido').length;

  return (
    <MobileLayout>
      {/* Header */}
      <header className="bg-gradient-primary px-4 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-white/80 text-sm">Olá,</p>
            <h1 className="text-white text-xl font-bold">{userProfile.nome}</h1>
          </div>
          <button className="relative p-2 bg-white/20 rounded-full">
            <BellIcon className="w-6 h-6 text-white" />
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-primary-600"></span>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/80 text-xs">Serviços Hoje</p>
            <p className="text-white text-2xl font-bold">{dashboardStats.servicosHoje}</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/80 text-xs">Ganhos Semana</p>
            <p className="text-white text-2xl font-bold">
              R$ {dashboardStats.ganhosSemana.toLocaleString('pt-BR')}
            </p>
          </div>
        </div>
      </header>

      <div className="px-4 -mt-4 space-y-4 pb-4">
        {/* Alert Cards */}
        {pendingValidation > 0 && (
          <Link href="/jobs?filter=concluido" className="card-interactive flex items-center gap-3 border-l-4 border-secondary-500">
            <div className="w-10 h-10 bg-secondary-100 rounded-full flex items-center justify-center">
              <CheckCircleIcon className="w-5 h-5 text-secondary-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-slate-800">{pendingValidation} serviço(s) aguardando validação</p>
              <p className="text-sm text-slate-500">Complete a validação para liberar pagamento</p>
            </div>
            <ChevronRightIcon className="w-5 h-5 text-slate-400" />
          </Link>
        )}

        {dashboardStats.pagamentosPendentes > 0 && (
          <Link href="/payments" className="card-interactive flex items-center gap-3 border-l-4 border-green-500">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <WalletIcon className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-slate-800">{dashboardStats.pagamentosPendentes} pagamento(s) pendentes</p>
              <p className="text-sm text-slate-500">Acompanhe o status dos seus pagamentos</p>
            </div>
            <ChevronRightIcon className="w-5 h-5 text-slate-400" />
          </Link>
        )}

        {/* Today's Jobs */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-slate-800">Serviços de Hoje</h2>
            <Link href="/jobs" className="text-primary-600 text-sm font-medium">
              Ver todos
            </Link>
          </div>

          {todayJobs.length === 0 ? (
            <div className="card text-center py-8">
              <BriefcaseIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">Nenhum serviço agendado para hoje</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todayJobs.map((job) => (
                <Link key={job.id} href={`/jobs/${job.id}`} className="card-interactive">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-slate-800">{job.cliente}</p>
                      <p className="text-sm text-slate-500">{job.tipoServico}</p>
                    </div>
                    <StatusBadge status={job.status} />
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <ClockIcon className="w-4 h-4" />
                      {job.horario}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPinIcon className="w-4 h-4" />
                      {job.bairro}
                    </span>
                  </div>
                  <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-sm text-slate-500">{job.itens.length} item(ns)</span>
                    <span className="font-bold text-primary-600">
                      R$ {job.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-bold text-slate-800 mb-3">Ações Rápidas</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/jobs" className="card text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <BriefcaseIcon className="w-6 h-6 text-primary-600" />
              </div>
              <p className="font-medium text-slate-700">Meus Serviços</p>
              <p className="text-xs text-slate-500">{jobs.length} total</p>
            </Link>
            <Link href="/payments" className="card text-center">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <WalletIcon className="w-6 h-6 text-green-600" />
              </div>
              <p className="font-medium text-slate-700">Pagamentos</p>
              <p className="text-xs text-slate-500">Ver histórico</p>
            </Link>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pendente: 'status-badge status-pending',
    em_andamento: 'status-badge status-active',
    concluido: 'status-badge status-completed',
    validado: 'status-badge status-validated',
    pago: 'status-badge bg-green-100 text-green-700',
  };

  const labels: Record<string, string> = {
    pendente: 'Pendente',
    em_andamento: 'Em Andamento',
    concluido: 'Concluído',
    validado: 'Validado',
    pago: 'Pago',
  };

  return (
    <span className={styles[status] || 'status-badge status-pending'}>
      {labels[status] || status}
    </span>
  );
}
