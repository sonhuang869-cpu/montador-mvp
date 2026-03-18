'use client';

import Image from 'next/image';
import MobileLayout from '@/components/layout/MobileLayout';
import {
  ChevronRightIcon,
  StarIcon,
  BriefcaseIcon,
  WalletIcon,
  CheckCircleIcon,
  EditIcon,
  BellIcon,
  UserIcon,
} from '@/components/icons';
import { userProfile } from '@/data/mockData';

export default function ProfilePage() {
  const menuItems = [
    { icon: UserIcon, label: 'Dados Pessoais', href: '#' },
    { icon: BellIcon, label: 'Notificações', href: '#' },
    { icon: WalletIcon, label: 'Dados Bancários', href: '#' },
    { icon: BriefcaseIcon, label: 'Histórico de Serviços', href: '#' },
  ];

  return (
    <MobileLayout>
      {/* Header */}
      <header className="bg-gradient-primary px-4 pt-12 pb-20">
        <h1 className="text-white text-2xl font-bold">Meu Perfil</h1>
      </header>

      <div className="px-4 -mt-16 pb-4 space-y-4">
        {/* Profile Card */}
        <div className="card">
          <div className="flex items-center gap-4 mb-4">
            <div className="relative">
              <Image
                src={userProfile.avatar}
                alt={userProfile.nome}
                width={80}
                height={80}
                className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
              />
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center shadow-lg">
                <EditIcon className="w-4 h-4 text-white" />
              </button>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-slate-800">{userProfile.nome}</h2>
              <p className="text-slate-500 text-sm">{userProfile.email}</p>
              <div className="flex items-center gap-1 mt-1">
                <StarIcon className="w-4 h-4 text-yellow-500" />
                <span className="font-semibold text-slate-700">{userProfile.rating}</span>
                <span className="text-slate-400 text-sm">({userProfile.totalServicos} serviços)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="card text-center">
            <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-2">
              <BriefcaseIcon className="w-5 h-5 text-primary-600" />
            </div>
            <p className="text-2xl font-bold text-slate-800">{userProfile.servicosMes}</p>
            <p className="text-xs text-slate-500">Este Mês</p>
          </div>
          <div className="card text-center">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-2">
              <WalletIcon className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-slate-800">
              {(userProfile.ganhosMes / 1000).toFixed(1)}k
            </p>
            <p className="text-xs text-slate-500">Ganhos</p>
          </div>
          <div className="card text-center">
            <div className="w-10 h-10 bg-secondary-100 rounded-xl flex items-center justify-center mx-auto mb-2">
              <CheckCircleIcon className="w-5 h-5 text-secondary-600" />
            </div>
            <p className="text-2xl font-bold text-slate-800">{userProfile.taxaAprovacao}%</p>
            <p className="text-xs text-slate-500">Aprovação</p>
          </div>
        </div>

        {/* Personal Info */}
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Informações</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">Telefone</span>
              <span className="text-slate-800">{userProfile.telefone}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">Documento</span>
              <span className="text-slate-800">{userProfile.documento}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-slate-500">Total de Serviços</span>
              <span className="text-slate-800">{userProfile.totalServicos}</span>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-2">Configurações</h3>
          <div className="divide-y divide-slate-100">
            {menuItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <a
                  key={i}
                  href={item.href}
                  className="flex items-center justify-between py-3 hover:bg-slate-50 -mx-4 px-4 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-slate-400" />
                    <span className="text-slate-700">{item.label}</span>
                  </div>
                  <ChevronRightIcon className="w-5 h-5 text-slate-400" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Logout */}
        <button className="w-full py-4 text-center text-red-600 font-medium hover:bg-red-50 rounded-xl transition-colors">
          Sair da Conta
        </button>

        {/* Version */}
        <p className="text-center text-slate-400 text-xs">
          Montador MVP v1.0.0
        </p>
      </div>
    </MobileLayout>
  );
}
