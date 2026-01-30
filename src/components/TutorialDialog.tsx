import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { 
  PlayCircle, 
  Package, 
  TrendingUp, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';

interface TutorialStep {
  icon: React.ElementType;
  title: string;
  description: string;
  details: string[];
}

const tutorialSteps: TutorialStep[] = [
  {
    icon: Package,
    title: '1. Cadastre seus Produtos',
    description: 'Comece adicionando seus produtos ao sistema.',
    details: [
      'Acesse a página "Produtos" no menu lateral',
      'Clique em "Novo Produto" para adicionar',
      'Preencha nome, categoria, preço e quantidade',
      'Adicione uma imagem do produto (opcional)',
      'Salve para adicionar ao estoque'
    ]
  },
  {
    icon: TrendingUp,
    title: '2. Registre Movimentações',
    description: 'Controle entradas e saídas do seu estoque.',
    details: [
      'Acesse "Movimentações" no menu',
      'Escolha o tipo: Entrada ou Saída',
      'Selecione o produto e a quantidade',
      'Para vendas, adicione dados do cliente',
      'Para compras, registre o fornecedor'
    ]
  },
  {
    icon: BarChart3,
    title: '3. Acompanhe pelo Dashboard',
    description: 'Visualize estatísticas em tempo real.',
    details: [
      'O Dashboard mostra visão geral do estoque',
      'Veja gráficos de vendas e compras',
      'Monitore produtos com estoque baixo',
      'Acompanhe valor total do inventário',
      'Identifique produtos mais vendidos'
    ]
  },
  {
    icon: BarChart3,
    title: '4. Gere Relatórios',
    description: 'Exporte dados e análises completas.',
    details: [
      'Acesse a página "Relatórios"',
      'Escolha o período desejado',
      'Visualize gráficos detalhados',
      'Exporte relatórios em PDF',
      'Compartilhe com sua equipe'
    ]
  },
  {
    icon: Settings,
    title: '5. Personalize o Sistema',
    description: 'Configure o sistema ao seu gosto.',
    details: [
      'Acesse "Configurações" no menu',
      'Atualize dados do seu perfil',
      'Escolha um tema de cores',
      'Personalize cores individualmente',
      'Altere sua senha quando necessário'
    ]
  }
];

interface TutorialDialogProps {
  trigger?: React.ReactNode;
}

const TutorialDialog = ({ trigger }: TutorialDialogProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [open, setOpen] = useState(false);

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentStep(0);
  };

  const step = tutorialSteps[currentStep];
  const Icon = step.icon;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" className="gap-2">
            <PlayCircle className="h-4 w-4" />
            Ver Tutorial
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <PlayCircle className="h-5 w-5 text-primary" />
            Como usar o NucleStockBR
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4">
          {/* Progress indicators */}
          <div className="flex gap-2 mb-6">
            {tutorialSteps.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  idx <= currentStep ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>

          {/* Step content */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>

            <div className="space-y-2 pl-2">
              {step.details.map((detail, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm">{detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-4 border-t">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </Button>

            <span className="text-sm text-muted-foreground">
              {currentStep + 1} de {tutorialSteps.length}
            </span>

            {currentStep === tutorialSteps.length - 1 ? (
              <Button onClick={handleClose} className="gap-1">
                Concluir
                <CheckCircle2 className="h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleNext} className="gap-1">
                Próximo
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TutorialDialog;