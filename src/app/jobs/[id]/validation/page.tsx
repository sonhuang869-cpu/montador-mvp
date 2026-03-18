'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import MobileLayout from '@/components/layout/MobileLayout';
import {
  ChevronLeftIcon,
  CameraIcon,
  CheckIcon,
  CheckCircleIcon,
  SignatureIcon,
  PlusIcon,
} from '@/components/icons';
import { jobs, validationChecklist } from '@/data/mockData';

export default function ValidationPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params.id as string;
  const job = jobs.find(j => j.id === jobId);

  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [photos, setPhotos] = useState<string[]>([]);
  const [hasSignature, setHasSignature] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!job) {
    return (
      <MobileLayout hideNav>
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-slate-500">Serviço não encontrado</p>
        </div>
      </MobileLayout>
    );
  }

  const toggleItem = (id: string) => {
    const newSet = new Set(checkedItems);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setCheckedItems(newSet);
  };

  const handleAddPhoto = () => {
    // Simulate adding a photo
    setPhotos([...photos, `foto_${photos.length + 1}.jpg`]);
  };

  const handleSignature = () => {
    setHasSignature(true);
  };

  const requiredItems = validationChecklist.filter(item => item.obrigatorio);
  const allRequiredChecked = requiredItems.every(item => checkedItems.has(item.id));
  const hasMinPhotos = photos.length >= 3;
  const canSubmit = allRequiredChecked && hasMinPhotos && hasSignature;

  const handleSubmit = async () => {
    if (!canSubmit) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    router.push(`/jobs/${jobId}/success`);
  };

  return (
    <MobileLayout hideNav>
      {/* Header */}
      <header className="bg-white px-4 pt-12 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="p-2 -ml-2 hover:bg-slate-100 rounded-full">
            <ChevronLeftIcon className="w-6 h-6 text-slate-600" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-800">Validação do Serviço</h1>
            <p className="text-sm text-slate-500">{job.cliente} - {job.id}</p>
          </div>
        </div>
      </header>

      <div className="px-4 py-4 space-y-6 pb-24">
        {/* Progress */}
        <div className="flex items-center gap-2">
          <div className={`flex-1 h-2 rounded-full ${allRequiredChecked ? 'bg-green-500' : 'bg-slate-200'}`}></div>
          <div className={`flex-1 h-2 rounded-full ${hasMinPhotos ? 'bg-green-500' : 'bg-slate-200'}`}></div>
          <div className={`flex-1 h-2 rounded-full ${hasSignature ? 'bg-green-500' : 'bg-slate-200'}`}></div>
        </div>

        {/* Checklist */}
        <div className="card">
          <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <CheckCircleIcon className="w-5 h-5 text-primary-600" />
            Checklist de Qualidade
          </h2>
          <div className="space-y-3">
            {validationChecklist.map((item) => (
              <label
                key={item.id}
                className="flex items-start gap-3 cursor-pointer"
              >
                <div
                  onClick={() => toggleItem(item.id)}
                  className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                    checkedItems.has(item.id)
                      ? 'bg-primary-600 border-primary-600'
                      : 'border-slate-300'
                  }`}
                >
                  {checkedItems.has(item.id) && (
                    <CheckIcon className="w-4 h-4 text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-slate-700">{item.item}</p>
                  {item.obrigatorio && (
                    <span className="text-xs text-red-500">Obrigatório</span>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Photos */}
        <div className="card">
          <h2 className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
            <CameraIcon className="w-5 h-5 text-primary-600" />
            Fotos do Serviço
          </h2>
          <p className="text-sm text-slate-500 mb-4">
            Mínimo 3 fotos {photos.length >= 3 && <span className="text-green-600">✓</span>}
          </p>

          <div className="grid grid-cols-3 gap-2">
            {photos.map((photo, i) => (
              <div key={i} className="aspect-square bg-slate-200 rounded-xl flex items-center justify-center relative">
                <CameraIcon className="w-8 h-8 text-slate-400" />
                <div className="absolute top-1 right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckIcon className="w-3 h-3 text-white" />
                </div>
              </div>
            ))}
            <button
              onClick={handleAddPhoto}
              className="aspect-square border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:border-primary-400 hover:text-primary-600 transition-colors"
            >
              <PlusIcon className="w-8 h-8" />
              <span className="text-xs mt-1">Adicionar</span>
            </button>
          </div>
        </div>

        {/* Signature */}
        <div className="card">
          <h2 className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
            <SignatureIcon className="w-5 h-5 text-primary-600" />
            Assinatura do Cliente
          </h2>
          <p className="text-sm text-slate-500 mb-4">
            Obtenha a assinatura digital do cliente
          </p>

          {hasSignature ? (
            <div className="h-32 bg-slate-50 rounded-xl border-2 border-green-500 flex items-center justify-center">
              <div className="text-center">
                <CheckCircleIcon className="w-12 h-12 text-green-500 mx-auto mb-2" />
                <p className="text-green-700 font-medium">Assinatura Coletada</p>
              </div>
            </div>
          ) : (
            <button
              onClick={handleSignature}
              className="w-full h-32 bg-slate-50 rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 hover:border-primary-400 hover:text-primary-600 transition-colors"
            >
              <SignatureIcon className="w-8 h-8 mb-2" />
              <span className="font-medium">Toque para coletar assinatura</span>
            </button>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 safe-bottom">
        <button
          onClick={handleSubmit}
          disabled={!canSubmit || isSubmitting}
          className={`w-full py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
            canSubmit
              ? 'bg-gradient-primary text-white'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Enviando...
            </>
          ) : (
            <>
              <CheckCircleIcon className="w-5 h-5" />
              Enviar para Validação
            </>
          )}
        </button>
      </div>
    </MobileLayout>
  );
}
