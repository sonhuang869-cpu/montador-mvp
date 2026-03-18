// Jobs/Orders Mock Data
export interface Job {
  id: string;
  cliente: string;
  endereco: string;
  bairro: string;
  cidade: string;
  data: string;
  horario: string;
  tipoServico: string;
  descricao: string;
  valor: number;
  status: 'pendente' | 'em_andamento' | 'concluido' | 'validado' | 'pago';
  itens: string[];
  observacoes?: string;
  telefone: string;
  fotos?: string[];
}

export const jobs: Job[] = [
  {
    id: 'JOB-001',
    cliente: 'Maria Silva',
    endereco: 'Rua das Flores, 123',
    bairro: 'Jardim América',
    cidade: 'São Paulo',
    data: '2026-03-18',
    horario: '09:00',
    tipoServico: 'Montagem Completa',
    descricao: 'Montagem de cozinha planejada completa com 8 módulos',
    valor: 450.00,
    status: 'pendente',
    itens: ['Armário Superior (4x)', 'Armário Inferior (3x)', 'Bancada'],
    telefone: '(11) 98765-4321',
  },
  {
    id: 'JOB-002',
    cliente: 'João Santos',
    endereco: 'Av. Brasil, 456',
    bairro: 'Centro',
    cidade: 'São Paulo',
    data: '2026-03-18',
    horario: '14:00',
    tipoServico: 'Montagem Parcial',
    descricao: 'Montagem de guarda-roupa casal com espelho',
    valor: 280.00,
    status: 'em_andamento',
    itens: ['Guarda-roupa 6 portas', 'Espelho'],
    observacoes: 'Cliente solicita cuidado extra com o espelho',
    telefone: '(11) 91234-5678',
  },
  {
    id: 'JOB-003',
    cliente: 'Ana Oliveira',
    endereco: 'Rua Consolação, 789',
    bairro: 'Consolação',
    cidade: 'São Paulo',
    data: '2026-03-17',
    horario: '10:00',
    tipoServico: 'Montagem Completa',
    descricao: 'Montagem de home office completo',
    valor: 320.00,
    status: 'concluido',
    itens: ['Mesa de escritório', 'Estante', 'Gaveteiro'],
    telefone: '(11) 99876-5432',
    fotos: ['foto1.jpg', 'foto2.jpg', 'foto3.jpg'],
  },
  {
    id: 'JOB-004',
    cliente: 'Pedro Costa',
    endereco: 'Rua Augusta, 1010',
    bairro: 'Cerqueira César',
    cidade: 'São Paulo',
    data: '2026-03-16',
    horario: '08:00',
    tipoServico: 'Montagem Completa',
    descricao: 'Montagem de quarto infantil',
    valor: 380.00,
    status: 'validado',
    itens: ['Cama com gavetas', 'Guarda-roupa 4 portas', 'Cômoda', 'Escrivaninha'],
    telefone: '(11) 98888-7777',
    fotos: ['foto1.jpg', 'foto2.jpg', 'foto3.jpg', 'foto4.jpg'],
  },
  {
    id: 'JOB-005',
    cliente: 'Carla Lima',
    endereco: 'Rua Oscar Freire, 500',
    bairro: 'Pinheiros',
    cidade: 'São Paulo',
    data: '2026-03-15',
    horario: '11:00',
    tipoServico: 'Montagem Completa',
    descricao: 'Montagem de sala de estar',
    valor: 290.00,
    status: 'pago',
    itens: ['Rack TV', 'Painel', 'Estante'],
    telefone: '(11) 97777-6666',
    fotos: ['foto1.jpg', 'foto2.jpg'],
  },
];

// Validation Checklist
export interface ChecklistItem {
  id: string;
  item: string;
  obrigatorio: boolean;
}

export const validationChecklist: ChecklistItem[] = [
  { id: '1', item: 'Todos os módulos montados corretamente', obrigatorio: true },
  { id: '2', item: 'Portas e gavetas funcionando', obrigatorio: true },
  { id: '3', item: 'Nivelamento verificado', obrigatorio: true },
  { id: '4', item: 'Área limpa após montagem', obrigatorio: true },
  { id: '5', item: 'Fotos do serviço concluído', obrigatorio: true },
  { id: '6', item: 'Assinatura do cliente', obrigatorio: true },
  { id: '7', item: 'Embalagens descartadas', obrigatorio: false },
  { id: '8', item: 'Ferragens extras entregues ao cliente', obrigatorio: false },
];

// Payments Mock Data
export interface Payment {
  id: string;
  jobId: string;
  cliente: string;
  valor: number;
  data: string;
  status: 'pendente' | 'validando' | 'liberado' | 'pago';
  metodoPagamento?: string;
}

export const payments: Payment[] = [
  {
    id: 'PAY-001',
    jobId: 'JOB-005',
    cliente: 'Carla Lima',
    valor: 290.00,
    data: '2026-03-15',
    status: 'pago',
    metodoPagamento: 'PIX',
  },
  {
    id: 'PAY-002',
    jobId: 'JOB-004',
    cliente: 'Pedro Costa',
    valor: 380.00,
    data: '2026-03-16',
    status: 'liberado',
  },
  {
    id: 'PAY-003',
    jobId: 'JOB-003',
    cliente: 'Ana Oliveira',
    valor: 320.00,
    data: '2026-03-17',
    status: 'validando',
  },
  {
    id: 'PAY-004',
    jobId: 'JOB-002',
    cliente: 'João Santos',
    valor: 280.00,
    data: '2026-03-18',
    status: 'pendente',
  },
];

// User Profile
export interface UserProfile {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  documento: string;
  avatar: string;
  rating: number;
  totalServicos: number;
  servicosMes: number;
  ganhosMes: number;
  taxaAprovacao: number;
}

export const userProfile: UserProfile = {
  id: 'USR-001',
  nome: 'Carlos Montador',
  email: 'carlos@email.com',
  telefone: '(11) 99999-8888',
  documento: '123.456.789-00',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  rating: 4.8,
  totalServicos: 156,
  servicosMes: 12,
  ganhosMes: 4250.00,
  taxaAprovacao: 98.5,
};

// Dashboard Stats
export interface DashboardStats {
  servicosHoje: number;
  servicosSemana: number;
  ganhosSemana: number;
  pendentesValidacao: number;
  pagamentosPendentes: number;
}

export const dashboardStats: DashboardStats = {
  servicosHoje: 2,
  servicosSemana: 8,
  ganhosSemana: 2850.00,
  pendentesValidacao: 1,
  pagamentosPendentes: 2,
};
