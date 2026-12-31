import type { LocalizedPair, ProfileCopy, ProfileLinks } from "./types";

// -- CONSTANTS
export const profileLinks: ProfileLinks = {
    email: "yanninadur@gmail.com",
    github: "https://github.com/yanni-nadur",
    linkedin: "https://linkedin.com/in/yanninaxim",
    whatsapp: "https://wa.me/5511949272576",
    resumeEn: "files/resume-en.pdf",
    resumePt: "files/resume-pt.pdf",
    avatar: "images/avatar.webp"
};

export const profileCopy: LocalizedPair<ProfileCopy> = {
    en: {
        name: "Yanni Ximenes",
        role: "Senior AI & Full Stack Software Engineer",
        status: "Available",
        statusMessage: "Open to new opportunities",
        aboutParagraphArray: [
            "I'm a Senior AI & Full Stack Software Engineer with over six years of experience building web applications, backend systems, and scalable solutions. I work with Angular, React, Next.js, TypeScript, Node.js, C#/.NET, ASP.NET Core, Entity Framework Core, Java, and Spring Boot across the full lifecycle, from architecture and implementation to deployment and support.",
            "I have end-to-end experience with software architecture, REST APIs, data modeling, system integrations, payment platforms, and marketplaces. I also work with LLMs and AI, building conversational solutions with OpenAI and OpenRouter, model routing, agents and tools, contextual memory, intent classification, retrieval, and real-time SSE streaming.",
            "I work with distributed systems, microservices, event-driven architectures, RabbitMQ, Amazon SQS and SNS, observability, and cloud infrastructure on AWS with Docker, Kubernetes, and CI/CD. I apply SOLID, Clean Architecture, Clean Code, Dependency Injection, DDD, and CQRS to build secure, scalable, maintainable products."
        ],
        initials: "YX"
    },
    pt: {
        name: "Yanni Ximenes",
        role: "Engenheiro de Software Sênior | IA & Full Stack",
        status: "Disponível",
        statusMessage: "Aberto a novas oportunidades",
        aboutParagraphArray: [
            "Sou Engenheiro de Software Sênior de IA e Full Stack, com mais de seis anos de experiência desenvolvendo aplicações web, sistemas backend e soluções escaláveis. Trabalho com Angular, React, Next.js, TypeScript, Node.js, C#/.NET, ASP.NET Core, Entity Framework Core, Java e Spring Boot em todo o ciclo, da arquitetura e implementação à implantação e suporte.",
            "Tenho experiência de ponta a ponta com arquitetura de software, APIs REST, modelagem de dados, integrações entre sistemas, plataformas de pagamento e marketplaces. Também atuo com LLMs e IA, construindo soluções conversacionais com OpenAI e OpenRouter, roteamento de modelos, agentes e ferramentas, memória contextual, classificação de intenções, recuperação de informações e streaming em tempo real com SSE.",
            "Trabalho com sistemas distribuídos, microsserviços, arquiteturas orientadas a eventos, RabbitMQ, Amazon SQS e SNS, observabilidade e infraestrutura em AWS com Docker, Kubernetes e CI/CD. Aplico SOLID, Clean Architecture, Clean Code, Dependency Injection, DDD e CQRS para construir produtos seguros, escaláveis e de fácil manutenção."
        ],
        initials: "YX"
    }
};
