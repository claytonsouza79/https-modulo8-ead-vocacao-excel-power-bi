// app/models/ModuleModel.js
window.VocacaoMVC = window.VocacaoMVC || { Models: {}, Views: {}, Controllers: {} };

window.VocacaoMVC.Models.ModuleModel = {
  data: {
  "id": "modulo-8-ead",
  "number": 8,
  "title": "Visualização, Dashboards e Compartilhamento",
  "subtitle": "Trilha prática EAD do Módulo 8: una Dados, Narrativa e Visuais com Storytelling, destaque seletivo de cores, KPIs/KRIs, rubrica de qualidade e Pitch de Dados em 4 minutos.",
  "course": "Excel com Power BI",
  "audience": "Jovens de 14 a 18 anos (Vocação EAD)",
  "totalHours": "4 horas EAD",
  "totalLessons": 2,
  "xpGoal": 1000,
  "assets": {
    "logo": "public/assets/img/logo-vocacao.png",
    "theo": "public/assets/img/theo.jpg",
    "mainScreen": "public/assets/img/pbi-relatorio-visuais.jpg"
  },
  "badges": [
    {
      "id": "b_aula44",
      "icon": "🎨",
      "name": "Narrador de Dados (Aula 44)",
      "desc": "Concluiu a Aula 44 EAD"
    },
    {
      "id": "b_aula47",
      "icon": "🎤",
      "name": "Mestre do Pitch (Aula 47)",
      "desc": "Concluiu a Aula 47 EAD"
    },
    {
      "id": "b_corrida",
      "icon": "🏎️",
      "name": "Piloto do Storytelling",
      "desc": "Completou a Corrida do Storytelling"
    },
    {
      "id": "b_cruzada",
      "icon": "🧩",
      "name": "Decifrador de Dashboards",
      "desc": "Completou a Palavra Cruzada"
    },
    {
      "id": "b_memoria",
      "icon": "🃏",
      "name": "Memória Visual",
      "desc": "Venceu o Jogo da Memória"
    },
    {
      "id": "b_dama",
      "icon": "♟️",
      "name": "Estrategista de Pitch",
      "desc": "Venceu a Dama do Pitch"
    }
  ],
  "lessons": [
    {
      "id": "aula-44",
      "number": "44",
      "modality": "EAD",
      "hours": "2h",
      "bloom": "Aplicar",
      "badgeId": "b_aula44",
      "title": "Prática de construção e formatação de visualizações. Storytelling com dados",
      "objective": "Montar e formatar uma página de relatório no Power BI Desktop aplicando os 3 pilares do Storytelling com Dados, KPIs/KRIs, títulos de insight e destaque seletivo.",
      "topics": [
        "Os 3 Pilares do Storytelling com Dados: Dados precisos + Narrativa clara + Visuais limpos",
        "KPI (Indicador de Desempenho/Meta) vs. KRI (Indicador de Risco, ex.: taxa de evasão)",
        "Títulos orientados a insight em vez de títulos genéricos ('Vendas por Mês')",
        "Destaque Seletivo: cinza suave no resto e cor forte apenas na categoria que exige ação imediata"
      ],
      "activation": {
        "title": "Título Genérico vs. Título que Conta História",
        "scenario": "Compare dois títulos para o mesmo gráfico: Título A: 'Vendas por Mês' vs. Título B: 'Vendas cresceram 34% no 4º trimestre impulsionadas pela linha esportiva'.",
        "challengeQuestion": "Por que o Título B já entrega valor antes mesmo de a pessoa ler os eixos?",
        "challengeAnswer": "Porque o <strong>Título B entrega a conclusão (insight) imediatamente</strong>! Quem lê já sabe o que aconteceu (+34%) e o motivo (linha esportiva), usando o gráfico apenas para confirmar visualmente a prova."
      },
      "cards": [
        {
          "tag": "3 Pilares",
          "title": "Dados + Narrativa + Visuais",
          "body": "Sem dados auditados não há verdade; sem narrativa não há direção; sem visuais limpos ninguém entende rápido."
        },
        {
          "tag": "KPI vs. KRI",
          "title": "Desempenho vs. Risco",
          "body": "<strong>KPI</strong> mede avanço rumo à meta (ex.: Taxa de Conclusão). <strong>KRI</strong> acende o alerta de risco (ex.: Evasão acima de 15%)."
        },
        {
          "tag": "Cor Inteligente",
          "title": "Destaque Seletivo",
          "body": "Pinte de <strong>cinza suave</strong> as barras comuns e use <strong>uma cor contrastante</strong> só no bairro ou oficina crítica que precisa de ação."
        },
        {
          "tag": "Fechamento",
          "title": "Recomendação de Ação",
          "body": "Inclua uma caixa de texto curta com o próximo passo prático: o que fazer a partir daquela descoberta!"
        }
      ],
      "slides": [
        {
          "title": "1. Estrutura de Storytelling em 3 Blocos",
          "text": "Todo bom dashboard responde em segundos: <strong>1) Contexto</strong> (o que estamos medindo), <strong>2) Descoberta/Conflito</strong> (onde está o alerta) e <strong>3) Ação Recomendada</strong>.",
          "formula": "Contexto  →  Descoberta (KPI / KRI)  →  Ação Recomendada",
          "tip": "Conhecer o público-alvo (diretoria vs. equipe técnica) define o nível de detalhe da tela!"
        },
        {
          "title": "2. Destaque Seletivo (Menos Arco-Íris, Mais Clareza)",
          "text": "Um gráfico com 8 cores gritantes cansa o olhar. Deixe as categorias normais em <strong>cinza neutro</strong> e pinte em <strong>rosa/vermelho</strong> apenas a categoria em alerta.",
          "formula": "Cinza Suave (Contexto)  +  1 Cor Forte (Foco de Decisão)",
          "tip": "O olho humano identifica a cor de destaque em menos de 1 segundo!"
        },
        {
          "title": "3. Cartões de KPI + KRI no Topo da Página",
          "text": "Organize a página em leitura em 'Z': <strong>topo</strong> com 3 cartões (2 KPIs + 1 KRI), <strong>meio</strong> com 2 gráficos limpos e <strong>base/lateral</strong> com caixa de Recomendação de Ação.",
          "formula": "Topo: 3 Cartões (KPI/KRI)  |  Centro: 2 Gráficos  |  Base: Recomendação",
          "tip": "Documentação Microsoft Learn: adicione visuais limpos e títulos dinâmicos no Power BI Desktop."
        }
      ],
      "simType": "storytelling",
      "quiz": [
        {
          "q": "Quais são os 3 pilares do Storytelling com Dados?",
          "opts": [
            "Dados precisos, Narrativa clara e Visuais limpos.",
            "Animação 3D, Música e 15 gráficos na mesma página.",
            "Apenas tabelas gigantes sem título."
          ],
          "correct": 0,
          "exp": "Acertou! Dados + Narrativa + Visuais trabalham juntos para gerar entendimento e ação."
        },
        {
          "q": "Como usar cor de destaque em um gráfico de barras para guiar imediatamente a atenção do público?",
          "opts": [
            "Pintar cada barra de uma cor neon diferente.",
            "Deixar as categorias comuns em cinza suave e aplicar cor forte apenas na barra crítica.",
            "Deixar tudo branco."
          ],
          "correct": 1,
          "exp": "Perfeito! O destaque seletivo elimina ruído e aponta instantaneamente onde agir."
        },
        {
          "q": "Qual título aplica corretamente o conceito de Storytelling com Dados?",
          "opts": [
            "'Oficinas por Bairro'",
            "'Oficina de Robótica concentra 42% da evasão — ação urgente no turno noturno'",
            "'Gráfico 1'"
          ],
          "correct": 1,
          "exp": "Mandou bem! O título orientado a insight já entrega a descoberta principal logo na leitura."
        }
      ],
      "practice": {
        "fileName": "storytelling_aula44_entregue.pbix",
        "steps": [
          "Baixe e abra <code>storytelling_ead_aula44.pbix</code> (dados de evasão e desempenho de oficinas culturais jovens) no Power BI Desktop gratuito.",
          "<strong>Passo 1:</strong> Monte uma página limpa com <strong>3 cartões</strong> (2 KPIs + 1 KRI) e <strong>2 gráficos principais</strong>.",
          "<strong>Passo 2:</strong> Escreva títulos orientados a insight, aplique <strong>destaque seletivo</strong> na oficina/bairro com maior risco de evasão e inclua uma caixa de texto breve com <strong>Recomendação de Ação</strong>.",
          "<strong>Passo 3:</strong> Salve como <code>storytelling_aula44_entregue.pbix</code> e envie na plataforma EAD!"
        ],
        "forumPrompt": "Compartilhe no fórum um print da página finalizada e escreva em 1 frase qual é a história principal que o seu relatório conta."
      },
      "docs": [
        {
          "label": "Adicionar visualizações a um relatório do Power BI (Microsoft Learn)",
          "url": "https://learn.microsoft.com/pt-br/power-bi/visuals/power-bi-report-add-visualizations"
        },
        {
          "label": "Introdução ao Power BI Desktop (Microsoft Learn)",
          "url": "https://learn.microsoft.com/pt-br/power-bi/fundamentals/desktop-getting-started"
        }
      ]
    },
    {
      "id": "aula-47",
      "number": "47",
      "modality": "EAD",
      "hours": "2h",
      "bloom": "Avaliar",
      "badgeId": "b_aula47",
      "title": "Revisão crítica e validação de dashboards. Storytelling com dados",
      "objective": "Julgar a qualidade de um dashboard interativo por rubrica técnica, aplicar cuidados de compartilhamento seguro e estruturar um Pitch de Dados de 4 minutos.",
      "topics": [
        "Storytelling baseado em Pitch (3 a 5 min): Contexto (30s) → Grande Insight (1m) → Demo com Filtros (1m30) → Recomendação (1m)",
        "Rubrica Oficial de Qualidade: Precisão (0–10), Clareza Visual (0–10), Interatividade (0–10) e Narrativa/Pitch (0–10)",
        "O que evitar no Pitch: ler números como robô, pedir desculpas ou gastar o tempo em detalhes técnicos não perguntados",
        "Cuidados no Compartilhamento: .pbix local vs. Workspace corporativo (Pro/PPU) e perigo de dados sensíveis em links públicos"
      ],
      "activation": {
        "title": "3 Minutos no Elevador com a Diretora",
        "scenario": "Você tem apenas 3 minutos no elevador com a diretora da empresa para apresentar as descobertas do seu dashboard.",
        "challengeQuestion": "Nos primeiros 30 segundos, você explica como fez o Power Query ou vai direto ao principal problema descoberto nos dados?",
        "challengeAnswer": "<strong>Vá direto ao problema de negócio e ao grande insight!</strong> Executivos querem saber primeiro o impacto e a recomendação. Deixe detalhes técnicos de Power Query e DAX prontos apenas se ela perguntar!"
      },
      "cards": [
        {
          "tag": "Pitch 4 Min",
          "title": "4 Blocos de Ouro",
          "body": "1) <strong>Contexto</strong> (30s) → 2) <strong>Grande Insight</strong> (1m) → 3) <strong>Demo Interativa</strong> com 2 filtros (1m30) → 4) <strong>Recomendação</strong> (1m)."
        },
        {
          "tag": "Rubrica",
          "title": "4 Critérios de Excelência",
          "body": "Avalie sempre de 0 a 10: <strong>Precisão</strong>, <strong>Clareza Visual</strong>, <strong>Interatividade</strong> e <strong>Narrativa/Pitch</strong>."
        },
        {
          "tag": "Ensaio",
          "title": "Teste os Filtros Antes",
          "body": "Clique em cada segmentador antes da apresentação ao vivo para ter certeza de que nenhum gráfico trava ou cruza errado."
        },
        {
          "tag": "Segurança",
          "title": "Compartilhamento Seguro",
          "body": "Nunca use <em>Publicar na Web</em> (link aberto) para dados de clientes ou da empresa! Em empresas, compartilhe só via <strong>Workspace (Pro/PPU)</strong>."
        }
      ],
      "slides": [
        {
          "title": "1. Estrutura do Pitch de Dados (4 Minutos)",
          "text": "<strong>0:00–0:30</strong> Pergunta de negócio • <strong>0:30–1:30</strong> KPIs e KRIs principais • <strong>1:30–3:00</strong> Clique em 2 filtros-chave provando a causa • <strong>3:00–4:00</strong> 'Com base nesses dados, sugerimos fazer X para ganhar Y'.",
          "formula": "Gancho (30s) → Evidência (1m) → Demo Filtros (1m30) → Ação (1m)",
          "tip": "Essa estrutura brilha tanto na Aula 48 quanto em entrevistas de emprego e Feiras Tech!"
        },
        {
          "title": "2. O que EVITAR na Apresentação",
          "text": "Não leia cada número da tela como um robô, não comece pedindo desculpas ('ficou simples...') e não gaste o tempo explicando cada etapa do Power Query se o público não perguntou.",
          "formula": "Postura Segura + Olho no Público + Foco na Decisão = Pitch Memorável",
          "tip": "Ensaie com cronômetro no celular para cravar entre 3 e 5 minutos!"
        },
        {
          "title": "3. Compartilhamento e Licenças no Mercado",
          "text": "Na Vocação salvamos e entregamos o arquivo <code>.pbix</code> (e opcionalmente PDF). Na empresa, você publica do Desktop para o <strong>Serviço do Power BI</strong> com licença <strong>Pro/PPU</strong> respeitando a LGPD.",
          "formula": "Estudo: .pbix local / PDF  |  Empresa: Publicar em Workspace Seguro (Pro/PPU)",
          "tip": "Documentação Microsoft Learn: o controle de permissões do Workspace protege dados sigilosos."
        }
      ],
      "simType": "pitch_rubrica",
      "quiz": [
        {
          "q": "Qual é a sequência ideal de um Pitch de Dados executivo de 4 minutos?",
          "opts": [
            "Contexto/Problema → Grande Insight → Demo Interativa com Filtros → Recomendação de Ação.",
            "Explicar Power Query por 3 minutos e mostrar o gráfico no último segundo.",
            "Ler todas as linhas da tabela em voz alta."
          ],
          "correct": 0,
          "exp": "Acertou! Começar pela dor de negócio e fechar com recomendação prática prende a atenção da diretoria."
        },
        {
          "q": "Por que é obrigatório ensaiar a navegação nos filtros antes da apresentação ao vivo?",
          "opts": [
            "Para garantir que todas as interações funcionam bem e escolher os 2 filtros exatos que provam seu insight.",
            "Porque os filtros só funcionam uma vez.",
            "Para apagar o histórico."
          ],
          "correct": 0,
          "exp": "Perfeito! Ensaiar evita surpresas e deixa sua demonstração fluida e segura."
        },
        {
          "q": "Ao trabalhar em uma empresa com dados sigilosos de clientes, qual cuidado de compartilhamento é obrigatório?",
          "opts": [
            "Nunca usar 'Publicar na Web' (link público aberto); usar Workspace corporativo com licença Pro/PPU e permissões restritas.",
            "Postar o link aberto nas redes sociais.",
            "Enviar a senha do banco de dados no chat."
          ],
          "correct": 0,
          "exp": "Mandou bem! Segurança da informação e LGPD andam sempre juntas com Business Intelligence."
        }
      ],
      "practice": {
        "fileName": "roteiro_pitch_aula47.docx",
        "steps": [
          "<strong>Passo 1:</strong> Avalie o dashboard-modelo da plataforma usando a <strong>Rubrica Oficial</strong> (Precisão 0–10, Clareza Visual 0–10, Interatividade 0–10, Narrativa/Pitch 0–10) com justificativas curtas.",
          "<strong>Passo 2:</strong> Escreva o <strong>Roteiro de Pitch de 4 minutos</strong> do seu Projeto Integrador (Aula 48) seguindo os 4 blocos: Contexto (30s), Insight (1m), Demo com 2 filtros (1m30) e Recomendação (1m).",
          "<strong>Passo 3:</strong> Cronometre uma leitura em voz alta e envie o roteiro + avaliação na plataforma EAD!"
        ],
        "forumPrompt": "Compartilhe no fórum a frase de fechamento (Recomendação Prática) do seu Pitch e dê um feedback positivo no roteiro de um colega."
      },
      "docs": [
        {
          "label": "Licenças e compartilhamento no Serviço do Power BI (Microsoft Learn)",
          "url": "https://learn.microsoft.com/pt-br/power-bi/fundamentals/end-user-license"
        },
        {
          "label": "Recursos do Power BI por tipo de licença (Microsoft Learn)",
          "url": "https://learn.microsoft.com/pt-br/power-bi/fundamentals/service-features-license-type"
        }
      ]
    }
  ]
},
  getModule() { return this.data; },
  getLessonById(id) { return this.data.lessons.find(l => l.id === id) || this.data.lessons[0]; }
};
