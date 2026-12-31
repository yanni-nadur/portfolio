import type { ExperienceEntry } from "./types";

// -- CONSTANTS
export const experienceArray: ExperienceEntry[] = [
    {
        id: "srm-asset",
        concurrentGroup: null,
        track: "career",
        startDate: "2026-12-01",
        endDate: null,
        logo: "images/companies/srmasset.webp",
        en: {
            company: "SRM Asset",
            role: "Software Engineer",
            period: "December 2026 - Present",
            location: "São Paulo, SP, Brazil",
            bullets: [
                "Software Engineer at SRM Asset, based in São Paulo, Brazil."
            ]
        },
        pt: {
            company: "SRM Asset",
            role: "Engenheiro de Software",
            period: "Dezembro 2026 - Atual",
            location: "São Paulo, SP, Brasil",
            bullets: [
                "Engenheiro de Software na SRM Asset, atuando em São Paulo, Brasil."
            ]
        }
    },
    {
        id: "synorios-role",
        concurrentGroup: "sister",
        track: "career",
        startDate: "2026-02-01",
        endDate: "2026-12-31",
        logo: "images/companies/synorios.webp",
        en: {
            company: "Synorios",
            role: "Senior AI & Software Engineer",
            period: "February 2026 - December 2026",
            location: "Miami, FL, United States (Remote)",
            bullets: [
                "Developed a continuous synchronization platform between people and AI with structured memory, identity modeling, and multi-model orchestration using Svelte 5, Next.js, TypeScript, Node.js/Fastify, and Supabase/PostgreSQL.",
                "Built conversational AI with OpenAI/OpenRouter model routing, intent detection, agentic tools, contextual memory, SSE streaming, and web search with caching and fallbacks.",
                "Implemented authentication, OAuth, idempotency, and concurrency controls, plus multimodal features with usage limits and cost control."
            ]
        },
        pt: {
            company: "Synorios",
            role: "Engenheiro de Software e IA Sênior",
            period: "Fevereiro 2026 - Dezembro 2026",
            location: "Miami, FL, Estados Unidos (Remoto)",
            bullets: [
                "Desenvolvi uma plataforma de sincronização contínua entre pessoas e IA com memória estruturada, modelagem de identidade e orquestração multimodelo usando Svelte 5, Next.js, TypeScript, Node.js/Fastify e Supabase/PostgreSQL.",
                "Construí experiências conversacionais com roteamento OpenAI/OpenRouter, detecção de intenções, ferramentas agênticas, memória contextual, streaming SSE e busca web com cache e fallbacks.",
                "Implementei autenticação, OAuth, idempotência e controle de concorrência, além de recursos multimodais com limites de uso e controle de custos."
            ]
        }
    },
    {
        id: "bamhub-role",
        concurrentGroup: "sister",
        track: "career",
        startDate: "2025-04-01",
        endDate: "2026-12-31",
        logo: "images/companies/bamhub.webp",
        en: {
            company: "BAMHUB | Business Lab",
            role: "Senior Full Stack Software Engineer",
            period: "April 2025 - December 2026",
            location: "Luxembourg (Remote)",
            bullets: [
                "Built full-stack platforms, REST APIs, and transactional systems with React, Next.js, Preact, Svelte, TypeScript, Node.js, Fastify, Deno, C#/.NET 8, ASP.NET Core, and Entity Framework Core.",
                "Delivered an integrated inventory and order management system with ERPNext integration and a layered backend (controllers, services, repositories).",
                "Built New Art Fiction marketplace flows with Stripe Checkout/Connect, commissions, payouts, idempotent webhooks, concurrency controls, and Supabase RLS."
            ]
        },
        pt: {
            company: "BAMHUB | Business Lab",
            role: "Engenheiro de Software Full Stack Sênior",
            period: "Abril 2025 - Dezembro 2026",
            location: "Luxemburgo (Remoto)",
            bullets: [
                "Desenvolvi plataformas full stack, APIs REST e sistemas transacionais com React, Next.js, Preact, Svelte, TypeScript, Node.js, Fastify, Deno, C#/.NET 8, ASP.NET Core e Entity Framework Core.",
                "Entreguei um sistema integrado de gestão de estoque e pedidos com integração ERPNext e backend em camadas (controllers, services, repositories).",
                "Implementei fluxos do marketplace New Art Fiction com Stripe Checkout/Connect, comissões, repasses, webhooks idempotentes, controle de concorrência e Supabase RLS."
            ]
        }
    },
    {
        id: "daytwo",
        concurrentGroup: null,
        track: "career",
        startDate: "2022-06-01",
        endDate: "2025-03-31",
        logo: "images/companies/daytwo.webp",
        en: {
            company: "DAYTWO",
            role: "Full Stack Software Engineer",
            period: "June 2022 - March 2025",
            location: "Oslo, Norway (Remote)",
            bullets: [
                "Developed web applications for international clients with React, Next.js, TypeScript, Craft CMS, C#/.NET, ASP.NET Core, and PHP/Laravel.",
                "Built a shared component library used across multiple sites, plus interactive schedules for Kongsberg Agenda and listings with geolocation for Soloneiendom.",
                "Optimized rendering, caching, and SQL queries, reaching sub-second load times on critical pages."
            ]
        },
        pt: {
            company: "DAYTWO",
            role: "Engenheiro de Software Full Stack",
            period: "Junho 2022 - Março 2025",
            location: "Oslo, Noruega (Remoto)",
            bullets: [
                "Desenvolvi aplicações web para clientes internacionais com React, Next.js, TypeScript, Craft CMS, C#/.NET, ASP.NET Core e PHP/Laravel.",
                "Construí uma biblioteca de componentes compartilhada usada em vários sites, além de programações interativas para a Kongsberg Agenda e listagens com geolocalização para a Soloneiendom.",
                "Otimizei renderização, cache e consultas SQL, alcançando carregamento inferior a um segundo em páginas críticas."
            ]
        }
    },
    {
        id: "futurebrand",
        concurrentGroup: null,
        track: "career",
        startDate: "2021-10-01",
        endDate: "2022-06-30",
        logo: "images/companies/futurebrand.webp",
        en: {
            company: "FutureBrand São Paulo",
            role: "Full Stack Developer",
            period: "October 2021 - June 2022",
            location: "São Paulo, SP, Brazil",
            bullets: [
                "Developed web applications and interactive experiences for multiple brands using React, Next.js, TypeScript, JavaScript, and C#/.NET/ASP.NET Core.",
                "Delivered the Milênio Capital financial platform with responsive interfaces, GSAP animations, and backend/API integrations.",
                "Improved performance, SEO, accessibility, and Core Web Vitals through code splitting, asset optimization, and reusable components."
            ]
        },
        pt: {
            company: "FutureBrand São Paulo",
            role: "Desenvolvedor Full Stack",
            period: "Outubro 2021 - Junho 2022",
            location: "São Paulo, SP, Brasil",
            bullets: [
                "Desenvolvi aplicações web e experiências interativas para diversas marcas com React, Next.js, TypeScript, JavaScript e C#/.NET/ASP.NET Core.",
                "Entreguei a plataforma financeira Milênio Capital com interfaces responsivas, animações em GSAP e integrações de backend e APIs.",
                "Melhorei performance, SEO, acessibilidade e Core Web Vitals com code splitting, otimização de assets e componentes reutilizáveis."
            ]
        }
    },
    {
        id: "tinpix",
        concurrentGroup: null,
        track: "career",
        startDate: "2021-06-01",
        endDate: "2021-10-31",
        logo: "images/companies/tinpix.webp",
        en: {
            company: "Tinpix",
            role: "Software Engineering Intern",
            period: "June 2021 - October 2021",
            location: "São Paulo, SP, Brazil",
            bullets: [
                "Developed frontend interfaces and REST APIs using JavaScript, SCSS, C#/.NET, and ASP.NET.",
                "Worked with PHP/CMS applications and MySQL integrations on the Prêmio Dupont content platform.",
                "Built reusable components and responsive interfaces from Figma layouts, using Git, code reviews, and agile practices."
            ]
        },
        pt: {
            company: "Tinpix",
            role: "Estagiário de Engenharia de Software",
            period: "Junho 2021 - Outubro 2021",
            location: "São Paulo, SP, Brasil",
            bullets: [
                "Desenvolvi interfaces frontend e APIs REST com JavaScript, SCSS, C#/.NET e ASP.NET.",
                "Atuei em aplicações PHP/CMS e integrações com MySQL na plataforma de conteúdo Prêmio Dupont.",
                "Construí componentes reutilizáveis e interfaces responsivas a partir de layouts do Figma, com Git, code reviews e metodologias ágeis."
            ]
        }
    },
    {
        id: "aurora",
        concurrentGroup: null,
        track: "career",
        startDate: "2020-05-01",
        endDate: null,
        logo: "images/companies/aurora.webp",
        en: {
            company: "Aurora Dev",
            role: "Freelance Full Stack Developer (Concurrent)",
            period: "May 2020 - Present",
            location: "São Paulo, SP, Brazil (Remote)",
            bullets: [
                "Working independently with small businesses and individual clients, delivering websites and web systems from requirements and scope to deployment and maintenance.",
                "Developed responsive sites with WordPress, HTML, CSS, JavaScript, and custom components, plus web systems with C#/.NET, ASP.NET, and REST API integrations.",
                "Delivered projects such as Nutri Karen Oliveira and Espaço Yoga Somos Um, handling hosting, domains, updates, and direct client communication."
            ]
        },
        pt: {
            company: "Aurora Dev",
            role: "Desenvolvedor Full Stack Freelancer (Atuação Paralela)",
            period: "Maio 2020 - Atual",
            location: "São Paulo, SP, Brasil (Remoto)",
            bullets: [
                "Atuo de forma independente com pequenas empresas e clientes individuais, entregando sites e sistemas web do levantamento de requisitos ao deploy e manutenção.",
                "Desenvolvi sites responsivos com WordPress, HTML, CSS, JavaScript e componentes personalizados, além de sistemas web com C#/.NET, ASP.NET e integrações com APIs REST.",
                "Entreguei projetos como Nutri Karen Oliveira e Espaço Yoga Somos Um, cuidando de hospedagem, domínios, atualizações e contato direto com clientes."
            ]
        }
    },
    {
        id: "grupo-lc",
        concurrentGroup: null,
        track: "career",
        startDate: "2020-03-01",
        endDate: "2020-05-31",
        logo: null,
        en: {
            company: "Grupo LC",
            role: "Mobile Systems Analyst",
            period: "March 2020 - May 2020",
            location: "São Paulo, SP, Brazil",
            bullets: [
                "Tested and validated Android applications and mobile systems, investigating unexpected behaviors and reproducing bugs.",
                "Documented test results and issues, supporting stability and quality improvements across mobile applications."
            ]
        },
        pt: {
            company: "Grupo LC",
            role: "Analista de Sistemas Mobile",
            period: "Março 2020 - Maio 2020",
            location: "São Paulo, SP, Brasil",
            bullets: [
                "Realizei testes e validação de aplicações Android e sistemas mobile, investigando comportamentos inesperados e reproduzindo erros.",
                "Documentei resultados de testes e problemas encontrados, apoiando a estabilidade e a qualidade das aplicações mobile."
            ]
        }
    },
    {
        id: "intermeio",
        concurrentGroup: null,
        track: "career",
        startDate: "2019-09-01",
        endDate: "2020-01-31",
        logo: null,
        en: {
            company: "Intermeio Soluções de Pagamento",
            role: "Software Engineering Intern | .NET",
            period: "September 2019 - January 2020",
            location: "São Paulo, SP, Brazil",
            bullets: [
                "Maintained internal C#/.NET payment and finance applications used by more than 100 people.",
                "Integrated REST APIs across approximately six services, optimized SQL queries, and supported testing and issue investigation."
            ]
        },
        pt: {
            company: "Intermeio Soluções de Pagamento",
            role: "Estagiário de Engenharia de Software | .NET",
            period: "Setembro 2019 - Janeiro 2020",
            location: "São Paulo, SP, Brasil",
            bullets: [
                "Realizei a manutenção de aplicações internas de pagamentos e finanças em C#/.NET, utilizadas por mais de 100 pessoas.",
                "Integrei APIs REST entre aproximadamente seis serviços, otimizei consultas SQL e apoiei testes e investigação de falhas."
            ]
        }
    },
    {
        id: "unip",
        concurrentGroup: null,
        track: "education",
        startDate: "2019-01-01",
        endDate: "2023-12-31",
        logo: "images/companies/unip.jpg",
        en: {
            company: "Universidade Paulista (UNIP)",
            role: "Bachelor of Science in Computer Science",
            period: "2019 - 2023",
            location: "São Paulo, Brazil",
            bullets: [
                "Equivalent GPA: 3.56/4.0.",
                "Full merit-based scholarship."
            ]
        },
        pt: {
            company: "Universidade Paulista (UNIP)",
            role: "Bacharelado em Ciência da Computação",
            period: "2019 - 2023",
            location: "São Paulo, Brasil",
            bullets: [
                "GPA equivalente: 3,56/4,0.",
                "Bolsa integral por mérito acadêmico."
            ]
        }
    },
    {
        id: "ccaa",
        concurrentGroup: null,
        track: "education",
        startDate: "2015-01-01",
        endDate: "2016-12-31",
        logo: null,
        en: {
            company: "CCAA",
            role: "English as a Second Language",
            period: "2015 - 2016",
            location: "Brazil",
            bullets: [
                "English language program focused on conversation, grammar, and fluency."
            ]
        },
        pt: {
            company: "CCAA",
            role: "Ensino de Inglês como Segundo Idioma",
            period: "2015 - 2016",
            location: "Brasil",
            bullets: [
                "Curso de inglês com foco em conversação, gramática e fluência."
            ]
        }
    }
];
