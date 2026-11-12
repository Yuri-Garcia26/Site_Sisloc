import {
  BarChart3,
  Briefcase,
  FileText,
  KeyRound,
  Package,
  PieChart,
  Settings2,
  ShoppingCart,
  TrendingUp,
  Truck,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type ModuleId =
  | "fiscal"
  | "financeiro"
  | "controladoria"
  | "suprimentos"
  | "compras"
  | "producao"
  | "comercial"
  | "vendas"
  | "transporte"
  | "gerencial"
  | "locacao"
  | "manutencao";

export type ErpModule = {
  id: ModuleId;
  label: string;
  icon: LucideIcon;
  /** Frase curta exibida no HUD quando o módulo está ativo. */
  signal: string;
};

export const MODULES: ErpModule[] = [
  { id: "fiscal", label: "Fiscal", icon: FileText, signal: "NF-e e faturas geradas a partir do contrato" },
  { id: "financeiro", label: "Financeiro", icon: Wallet, signal: "Contas a receber conciliadas automaticamente" },
  { id: "controladoria", label: "Controladoria", icon: PieChart, signal: "Centros de custo apurados em tempo real" },
  { id: "suprimentos", label: "Suprimentos", icon: Package, signal: "Estoque de equipamentos sincronizado" },
  { id: "compras", label: "Compras", icon: ShoppingCart, signal: "Pedidos de compra disparados por demanda" },
  { id: "producao", label: "Produção", icon: Settings2, signal: "Ordens de produção ligadas à frota" },
  { id: "comercial", label: "Comercial", icon: Briefcase, signal: "Orçamentos convertidos em contrato" },
  { id: "vendas", label: "Vendas", icon: TrendingUp, signal: "Funil de vendas integrado ao ERP" },
  { id: "transporte", label: "Transporte", icon: Truck, signal: "Remessas e devoluções rastreadas" },
  { id: "gerencial", label: "Gerencial", icon: BarChart3, signal: "Indicadores consolidados da locadora" },
  { id: "locacao", label: "Locação", icon: KeyRound, signal: "Contratos de locação assinados digitalmente" },
  { id: "manutencao", label: "Manutenção", icon: Wrench, signal: "Preventivas agendadas pelo uso do ativo" },
];

export const getModule = (id: ModuleId) => MODULES.find((m) => m.id === id)!;

