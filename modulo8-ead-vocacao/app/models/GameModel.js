// app/models/GameModel.js — Jogos do Módulo 8 EAD
window.VocacaoMVC = window.VocacaoMVC || { Models: {}, Views: {}, Controllers: {} };

window.VocacaoMVC.Models.GameModel = {
  "raceGates": [
    {
      "prompt": "Os 3 pilares do Storytelling com Dados são Dados, Visuais e:",
      "lanes": [
        "Narrativa",
        "Animação 3D",
        "Planilha oculta"
      ],
      "correct": 0
    },
    {
      "prompt": "Um indicador que acende alerta de RISCO (ex.: evasão) chama-se:",
      "lanes": [
        "KRI",
        "CSV",
        "UTF-8"
      ],
      "correct": 0
    },
    {
      "prompt": "Na técnica de Destaque Seletivo, as barras comuns ficam em:",
      "lanes": [
        "Cinza suave",
        "Neon piscando",
        "Invisíveis"
      ],
      "correct": 0
    },
    {
      "prompt": "O que falar nos primeiros 30 segundos de um Pitch de Dados?",
      "lanes": [
        "Contexto e Problema",
        "Código M completo",
        "Pedir desculpas"
      ],
      "correct": 0
    },
    {
      "prompt": "Para dados sigilosos da empresa, qual opção NUNCA devemos usar?",
      "lanes": [
        "Publicar na Web público",
        "Workspace Pro restrito",
        "Salvar .pbix local"
      ],
      "correct": 0
    },
    {
      "prompt": "Como exportar seu dashboard no Power BI Desktop gratuito para portfólio?",
      "lanes": [
        "Exportar para PDF",
        "Imprimir código",
        "Mudar para .mp3"
      ],
      "correct": 0
    }
  ],
  "crossword": {
    "size": 10,
    "words": [
      {
        "num": 1,
        "dir": "V",
        "r": 0,
        "c": 4,
        "word": "DASHBOARD",
        "clue": "Painel visual interativo que reúne KPIs, KRIs e gráficos."
      },
      {
        "num": 2,
        "dir": "H",
        "r": 0,
        "c": 2,
        "word": "DADOS",
        "clue": "Primeiro pilar do Storytelling: precisam estar auditados e confiáveis."
      },
      {
        "num": 3,
        "dir": "H",
        "r": 2,
        "c": 4,
        "word": "STORY",
        "clue": "____telling: arte de transformar números em narrativa clara."
      },
      {
        "num": 4,
        "dir": "H",
        "r": 4,
        "c": 3,
        "word": "PBIX",
        "clue": "Extensão oficial do arquivo de projeto salvo no Power BI Desktop."
      },
      {
        "num": 5,
        "dir": "H",
        "r": 6,
        "c": 0,
        "word": "CARTAO",
        "clue": "Visual ideal para destacar um KPI ou KRI no topo do relatório (sem til)."
      },
      {
        "num": 6,
        "dir": "H",
        "r": 8,
        "c": 4,
        "word": "DESIGN",
        "clue": "Cuidado estético de hierarquia, cores e espaço em branco no painel."
      }
    ]
  },
  "memoryPairs": [
    {
      "id": 1,
      "a": "KPI",
      "b": "Indicador de desempenho ligado a uma meta"
    },
    {
      "id": 2,
      "a": "KRI",
      "b": "Indicador de risco que dispara alerta preventivo"
    },
    {
      "id": 3,
      "a": "Destaque Seletivo",
      "b": "Cinza nas categorias comuns + cor forte no ponto crítico"
    },
    {
      "id": 4,
      "a": "Título de Insight",
      "b": "Já entrega a descoberta principal antes mesmo dos eixos"
    },
    {
      "id": 5,
      "a": "Pitch de 4 Minutos",
      "b": "Contexto → Insight → Demo com 2 Filtros → Recomendação"
    },
    {
      "id": 6,
      "a": "Workspace (Pro/PPU)",
      "b": "Ambiente seguro corporativo para compartilhar dashboards"
    }
  ],
  "checkersChallenges": [
    {
      "q": "Qual o tempo ideal recomendado para um Pitch de Dados executivo?",
      "opts": [
        "Entre 3 e 5 minutos",
        "45 minutos",
        "10 segundos"
      ],
      "correct": 0
    },
    {
      "q": "Qual elemento fecha com chave de ouro uma página de Storytelling?",
      "opts": [
        "Uma Recomendação Prática de Ação",
        "Uma tabela com 500 linhas",
        "Um gráfico sem título"
      ],
      "correct": 0
    },
    {
      "q": "O que significa a sigla KRI em dashboards gerenciais?",
      "opts": [
        "Key Risk Indicator (Indicador-Chave de Risco)",
        "Key Row Index",
        "Kit de Relatório Interno"
      ],
      "correct": 0
    },
    {
      "q": "Por que evitar ler todos os números do dashboard como um robô no Pitch?",
      "opts": [
        "Porque o público perde o foco da descoberta principal e da decisão",
        "Porque o Power BI trava",
        "Porque números não importam"
      ],
      "correct": 0
    },
    {
      "q": "Qual formato gratuito permite mostrar seu dashboard em entrevistas sem precisar de conta paga?",
      "opts": [
        "Arquivo .pbix local + Exportar para PDF",
        "Link público com dados sigilosos",
        "Arquivo .exe"
      ],
      "correct": 0
    },
    {
      "q": "Quais são os 4 critérios da Rubrica Oficial de validação de dashboards?",
      "opts": [
        "Precisão, Clareza Visual, Interatividade e Narrativa/Pitch",
        "Tamanho do arquivo, Cor, Fonte e Som",
        "Apenas quantidade de gráficos"
      ],
      "correct": 0
    }
  ]
};
