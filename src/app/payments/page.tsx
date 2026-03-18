'use client';

import { useState } from 'react';
import Link from 'next/link';
import MobileLayout from '@/components/layout/MobileLayout';
import { WalletIcon, CalendarIcon, ChevronRightIcon } from '@/components/icons';
import { payments, Payment, userProfile } from '@/data/mockData';

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'pendente', label: 'Pendentes' },
  { value: 'validando', label: 'Validando' },
  { value: 'liberado', label: 'Liberados' },
  { value: 'pago', label: 'Pagos' },
];

export default function PaymentsPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredPayments = activeFilter === 'all'
    ? payments
    : payments.filter(p => p.status === activeFilter);

  const totalPendente = payments
    .filter(p => p.status === 'pendente' || p.status === 'validando')
    .reduce((sum, p) => sum + p.valor, 0);

  const totalLiberado = payments
    .filter(p => p.status === 'liberado')
    .reduce((sum, p) => sum + p.valor, 0);

  return (
    <MobileLayout>
      {/* Header with Balance */}
      <header className="bg-gradient-primary px-4 pt-12 pb-6">
        <h1 className="text-white text-2xl font-bold mb-6">Pagamentos</h1>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/80 text-xs mb-1">A Receber</p>
            <p className="text-white text-xl font-bold">
              R$ {totalLiberado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/80 text-xs mb-1">Em Validação</p>
            <p className="text-white text-xl font-bold">
              R$ {totalPendente.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {/* Month Stats */}
        <div className="mt-4 bg-white rounded-xl p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm">Ganhos do Mês</p>
              <p className="text-2xl font-bold text-slate-800">
                R$ {userProfile.ganhosMes.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <WalletIcon className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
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

      {/* Payments List */}
      <div className="px-4 py-4 space-y-3">
        {filteredPayments.length === 0 ? (
          <div className="card text-center py-8">
            <WalletIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">Nenhum pagamento encontrado</p>
          </div>
        ) : (
          filteredPayments.map((payment) => (
            <PaymentCard key={payment.id} payment={payment} />
          ))
        )}
      </div>
    </MobileLayout>
  );
}

function PaymentCard({ payment }: { payment: Payment }) {
  const statusStyles: Record<string, { bg: string; text: string; label: string }> = {
    pendente: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Pendente' },
    validando: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Validando' },
    liberado: { bg: 'bg-green-100', text: 'text-green-700', label: 'Liberado' },
    pago: { bg: 'bg-slate-100', text: 'text-slate-700', label: 'Pago' },
  };

  const style = statusStyles[payment.status] || statusStyles.pendente;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
  };

  return (
    <Link href={`/jobs/${payment.jobId}`} className="card-interactive block">
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="font-semibold text-slate-800">{payment.cliente}</p>
          <p className="text-sm text-slate-500">{payment.jobId}</p>
        </div>
        <span className={`status-badge ${style.bg} ${style.text}`}>
          {style.label}
        </span>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
        <div className="flex items-center gap-1 text-sm text-slate-500">
          <CalendarIcon className="w-4 h-4" />
          {formatDate(payment.data)}
        </div>
        <div className="text-right">
          <p className="font-bold text-lg text-slate-800">
            R$ {payment.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          {payment.metodoPagamento && (
            <p className="text-xs text-slate-500">{payment.metodoPagamento}</p>
          )}
        </div>
      </div>

      {payment.status === 'liberado' && (
        <div className="mt-3 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between text-sm">
            <span className="text-green-600 font-medium">Disponível para saque</span>
            <ChevronRightIcon className="w-4 h-4 text-green-600" />
          </div>
        </div>
      )}
    </Link>
  );
}
