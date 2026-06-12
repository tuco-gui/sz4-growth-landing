"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Gauge,
  LineChart,
  MessageCircle,
  Network,
  Radar,
  RefreshCcw,
  Rocket,
  Settings2,
  ShieldCheck,
  Target,
  Workflow,
  Zap,
} from "lucide-react";

const whatsappMessage =
  "Olá, quero entender como a SZ4 pode ajudar minha empresa a crescer com marketing, vendas, CRM e automações.";
const whatsappLink = `https://wa.me/5500000000000?text=${encodeURIComponent(
  whatsappMessage
)}`;

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

const pillars = [
  {
    title: "Aquisição",
    icon: Target,
    text: "Tráfego pago, SEO, mídia, criativos, canais de entrada e CAC marginal.",
  },
  {
    title: "Conversão",
    icon: Gauge,
    text: "Landing pages, copy, UX, oferta, prova social, remarketing e CRO.",
  },
  {
    title: "Vendas",
    icon: LineChart,
    text: "CRM, pipeline, cadência comercial, scripts, follow-up, BANT e SPIN Selling.",
  },
  {
    title: "Retenção",
    icon: RefreshCcw,
    text: "NPS, LTV, recorrência, pós-venda, upsell, cross-sell e encantamento.",
  },
  {
    title: "Automação",
    icon: Bot,
    text: "CRM, atendimento, relatórios, follow-ups, jornadas e agentes inteligentes.",
  },
  {
    title: "Tecnologia",
    icon: Network,
    text: "Aplicativos, sistemas sob medida, portais, dashboards e CRMs personalizados.",
  },
];

const warningSigns = [
  "Leads chegam, mas não viram venda.",
  "O time comercial não segue cadência clara.",
  "O CRM existe, mas não é usado com inteligência.",
  "Os relatórios não mostram o que realmente gera lucro.",
  "O CAC sobe e ninguém sabe exatamente por quê.",
  "O cliente compra, mas não permanece.",
  "A empresa depende de esforço manual para crescer.",
];

const automations = [
  "Automação de CRM",
  "Automação de WhatsApp",
  "Atendimento com inteligência artificial",
  "Relatórios e dashboards",
  "Follow-up comercial",
  "Onboarding",
  "Pós-venda",
  "Implantação e otimização do Kommo",
  "Aplicativos sob medida",
  "Sistemas internos e plataformas personalizadas",
];

const metrics = [
  "CAC",
  "LTV",
  "ROI",
  "Ticket médio",
  "Taxa de conversão",
  "CTR",
  "CPC",
  "CPL",
  "CPM",
  "ROAS",
  "Funil de vendas",
  "Tempo de resposta",
  "Taxa de follow-up",
  "Churn",
  "NPS",
  "Retenção",
  "Maturidade de CRM",
  "Jornada do cliente",
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-sz4-red/30 bg-sz4-red/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-sz4-red">
      <span className="h-1.5 w-1.5 rounded-full bg-sz4-red" />
      {children}
    </span>
  );
}

function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="green-cta inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:shadow-greenGlow"
    >
      {children}
      <ArrowRight size={18} />
    </a>
  );
}

function SecondaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:border-white/50 hover:bg-white/10"
    >
      {children}
    </a>
  );
}

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="section-container flex h-20 items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/sz4-logo.png"
            alt="SZ4 Growth Marketing"
            width={132}
            height={72}
            className="h-12 w-auto rounded bg-white px-2 py-1"
            priority
          />
        </a>

        <nav className="hidden items-center gap-8 text-sm text-white/70 lg:flex">
          <a className="hover:text-white" href="#metodo">Método</a>
          <a className="hover:text-white" href="#automacao">Automação</a>
          <a className="hover:text-white" href="#diagnostico">Diagnóstico</a>
          <a className="hover:text-white" href="#contato">Contato</a>
        </nav>

        <a
          href="#contato"
          className="hidden rounded-full border border-sz4-red/40 px-5 py-3 text-xs font-black uppercase tracking-wide text-white transition hover:bg-sz4-red md:inline-flex"
        >
          Solicitar diagnóstico
        </a>
      </div>
    </header>
  );
}

function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-0 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-sz4-red/20 blur-[120px]" />
      <div className="dashboard-grid absolute inset-0 opacity-35" />
      <motion.div
        aria-hidden
        className="absolute right-[8%] top-[22%] hidden h-[360px] w-[360px] rounded-full border border-sz4-red/30 lg:block"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 42, ease: "linear" }}
      >
        <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-sz4-red shadow-redGlow" />
        <div className="absolute bottom-8 left-8 h-2 w-2 rounded-full bg-white/70" />
        <div className="absolute right-10 top-24 h-2 w-2 rounded-full bg-sz4-green" />
      </motion.div>
      <motion.div
        aria-hidden
        className="absolute left-[4%] top-[32%] hidden h-[260px] w-[260px] rounded-full border border-white/10 lg:block"
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 55, ease: "linear" }}
      />
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <HeroBackground />
      <div className="section-container relative z-10 grid items-center gap-12 py-20 lg:grid-cols-[1.1fr_.9fr]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6 }}
        >
          <SectionLabel>Crescimento previsível</SectionLabel>

          <h1 className="mt-8 max-w-5xl text-5xl font-black leading-[0.95] tracking-[-0.06em] text-white md:text-7xl lg:text-8xl">
            Crescimento previsível não nasce de campanha.
            <span className="block text-white/70">Nasce de </span>
            <span className="red-text">método, dados e sistemas.</span>
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-sz4-muted md:text-xl">
            A SZ4 Growth Marketing estrutura marketing, vendas, CRM, automações
            e tecnologia para transformar empresas em operações escaláveis,
            mensuráveis e lucrativas.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <PrimaryButton href="#contato">Quero meu diagnóstico estratégico</PrimaryButton>
            <SecondaryButton href={whatsappLink}>Falar pelo WhatsApp</SecondaryButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="card-border rounded-[32px] bg-white/[0.04] p-5 shadow-redGlow backdrop-blur">
            <div className="rounded-[24px] border border-white/10 bg-sz4-card p-6">
              <Image
                src="/sz4-logo.png"
                alt="SZ4 Growth Marketing"
                width={520}
                height={520}
                className="mx-auto mb-8 w-full max-w-[360px] rounded-2xl bg-white p-6"
                priority
              />

              <div className="grid gap-4">
                {[
                  ["Leads", "capturados"],
                  ["CRM", "organizado"],
                  ["Follow-up", "automatizado"],
                  ["Indicadores", "visíveis"],
                ].map(([title, status]) => (
                  <div
                    key={title}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-4"
                  >
                    <div>
                      <p className="text-sm font-black text-white">{title}</p>
                      <p className="text-xs text-sz4-muted">{status}</p>
                    </div>
                    <CheckCircle2 className="text-sz4-green" size={22} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="relative border-y border-white/10 bg-sz4-graphite py-24">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]"
        >
          <div>
            <SectionLabel>O problema real</SectionLabel>
            <h2 className="mt-6 text-4xl font-black leading-tight tracking-[-0.04em] md:text-6xl">
              O crescimento trava quando marketing, vendas e operação trabalham separados.
            </h2>
            <p className="mt-6 text-lg leading-8 text-sz4-muted">
              Você pode investir mais em anúncios, contratar mais vendedores e publicar mais conteúdo.
              Mas se a operação não tiver processo, CRM, rastreamento, automação e leitura de dados,
              o crescimento continua instável.
            </p>
            <p className="mt-8 border-l-4 border-sz4-red pl-5 text-xl font-bold leading-8">
              Quando o crescimento depende de improviso, ele não escala. Ele apenas oscila.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {warningSigns.map((item, index) => (
              <motion.div
                key={item}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="group rounded-3xl border border-white/10 bg-sz4-card p-6 transition hover:-translate-y-1 hover:border-sz4-red/45 hover:shadow-redGlow"
              >
                <ShieldCheck className="mb-5 text-sz4-red" size={26} />
                <p className="font-bold leading-7 text-white/90">{item}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Method() {
  return (
    <section id="metodo" className="relative overflow-hidden bg-black py-24">
      <div className="absolute inset-0 bg-radial-red opacity-60" />
      <div className="section-container relative z-10">
        <div className="max-w-4xl">
          <SectionLabel>Método SZ4</SectionLabel>
          <h2 className="mt-6 text-4xl font-black leading-tight tracking-[-0.04em] md:text-6xl">
            O Método SZ4 conecta aquisição, conversão, vendas, retenção e tecnologia.
          </h2>
          <p className="mt-6 text-lg leading-8 text-sz4-muted">
            Nossa metodologia analisa a operação inteira antes de propor qualquer ação.
            Não começamos por campanha. Começamos pelo diagnóstico.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="card-border group rounded-[28px] bg-sz4-card/90 p-7 transition hover:-translate-y-1 hover:bg-sz4-card hover:shadow-redGlow"
              >
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-sz4-red/12 text-sz4-red">
                  <Icon size={28} />
                </div>
                <h3 className="text-2xl font-black">{pillar.title}</h3>
                <p className="mt-4 leading-7 text-sz4-muted">{pillar.text}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12">
          <PrimaryButton href="#contato">Quero descobrir onde minha operação está travando</PrimaryButton>
        </div>
      </div>
    </section>
  );
}

function AutomationFlow() {
  const steps = [
    ["Lead", "Entrada qualificada"],
    ["CRM", "Processamento"],
    ["Vendas", "Ação comercial"],
    ["Follow-up", "Automação"],
    ["Dashboard", "Decisão"],
  ];

  return (
    <div className="rounded-[32px] border border-white/10 bg-black/40 p-5">
      <div className="relative grid gap-4 lg:grid-cols-5">
        {steps.map(([title, text], index) => (
          <div key={title} className="relative rounded-3xl border border-sz4-red/25 bg-sz4-card p-5">
            <div className="mb-8 flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sz4-red text-sm font-black">
                {index + 1}
              </span>
              <Zap className="text-sz4-green" size={20} />
            </div>
            <h4 className="text-lg font-black">{title}</h4>
            <p className="mt-2 text-sm text-sz4-muted">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Automation() {
  return (
    <section id="automacao" className="relative overflow-hidden bg-sz4-charcoal py-24">
      <div className="section-container">
        <div className="grid items-center gap-14 lg:grid-cols-[.95fr_1.05fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <SectionLabel>Tecnologia e automação</SectionLabel>
            <h2 className="mt-6 text-4xl font-black leading-tight tracking-[-0.04em] md:text-6xl">
              Marketing sem automação gera retrabalho. Vendas sem CRM perdem dinheiro.
            </h2>
            <p className="mt-6 text-lg leading-8 text-sz4-muted">
              A SZ4 desenvolve soluções tecnológicas para empresas que querem crescer com menos
              desperdício operacional. Entregamos automações e sistemas que reduzem tarefas manuais,
              aumentam velocidade comercial e dão clareza para tomada de decisão.
            </p>
            <p className="mt-7 rounded-3xl border border-sz4-red/30 bg-sz4-red/10 p-5 font-bold leading-7">
              Somos especialistas em conectar marketing, vendas e tecnologia em um único ecossistema operacional.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <AutomationFlow />
          </motion.div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {automations.map((item, index) => (
            <motion.div
              key={item}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.03 }}
              className="rounded-2xl border border-white/10 bg-black/35 p-5"
            >
              <Settings2 className="mb-4 text-sz4-red" size={22} />
              <p className="text-sm font-bold leading-6">{item}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12">
          <PrimaryButton href="#contato">Quero automatizar minha operação</PrimaryButton>
        </div>
      </div>
    </section>
  );
}

function Diagnostic() {
  return (
    <section id="diagnostico" className="dashboard-grid bg-black py-24">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <SectionLabel>Diagnóstico</SectionLabel>
            <h2 className="mt-6 text-4xl font-black leading-tight tracking-[-0.04em] md:text-6xl">
              Antes de escalar, nós medimos.
            </h2>
            <p className="mt-6 text-lg leading-8 text-sz4-muted">
              O diagnóstico SZ4 identifica gargalos reais da operação com base em indicadores
              de performance, não em opinião.
            </p>
            <p className="mt-8 text-xl font-bold leading-8 text-white">
              O resultado é um mapa claro do que precisa ser corrigido, testado, automatizado e escalado.
            </p>
            <div className="mt-10">
              <PrimaryButton href="#contato">Solicitar diagnóstico da SZ4</PrimaryButton>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.02 }}
                className="rounded-2xl border border-white/10 bg-sz4-card/90 p-5"
              >
                <BarChart3 className="mb-5 text-sz4-green" size={20} />
                <p className="font-black">{metric}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Authority() {
  return (
    <section className="border-y border-white/10 bg-sz4-graphite py-24">
      <div className="section-container text-center">
        <SectionLabel>Autoridade</SectionLabel>
        <h2 className="mx-auto mt-6 max-w-5xl text-4xl font-black leading-tight tracking-[-0.04em] md:text-7xl">
          Não vendemos campanha. Construímos <span className="red-text">previsibilidade.</span>
        </h2>
        <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-sz4-muted">
          A SZ4 trabalha com empresas que precisam transformar crescimento em processo, e não em sorte.
          Nossa atuação combina método científico, frameworks de growth, estrutura comercial, CRM,
          automações e tecnologia aplicada à performance.
        </p>
        <p className="mx-auto mt-12 max-w-4xl border-y border-sz4-red/30 py-8 text-2xl font-black leading-tight md:text-4xl">
          A métrica é o espelho. O método é o caminho. A escala é consequência.
        </p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden bg-black py-24">
      <div className="absolute inset-0 bg-radial-red opacity-70" />
      <div className="section-container relative z-10">
        <div className="grid overflow-hidden rounded-[36px] border border-sz4-red/30 bg-white text-black shadow-redGlow lg:grid-cols-[.9fr_1.1fr]">
          <div className="bg-sz4-card p-8 text-white md:p-12">
            <SectionLabel>Próximo passo</SectionLabel>
            <h2 className="mt-6 text-4xl font-black leading-tight tracking-[-0.04em] md:text-6xl">
              Receba uma análise estratégica da sua operação.
            </h2>
            <p className="mt-6 text-lg leading-8 text-sz4-muted">
              Na análise, vamos identificar onde sua empresa está perdendo dinheiro,
              quais gargalos impedem o crescimento e quais ações podem gerar impacto mais rápido.
            </p>

            <div className="mt-8 grid gap-4">
              {[
                "O que corrigir primeiro",
                "Quais canais priorizar",
                "Onde automatizar",
                "Como melhorar conversão",
                "Como estruturar CRM e vendas",
                "Como acompanhar os indicadores certos",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-sz4-green" size={20} />
                  <span className="font-bold">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <SecondaryButton href={whatsappLink}>Prefiro falar pelo WhatsApp</SecondaryButton>
            </div>
          </div>

          <form
            className="p-8 md:p-12"
            action="https://formspree.io/f/SEU_ENDPOINT_AQUI"
            method="POST"
          >
            <h3 className="text-3xl font-black tracking-[-0.03em]">Solicite seu diagnóstico</h3>
            <p className="mt-3 leading-7 text-black/65">
              Preencha os dados abaixo para entendermos se conseguimos ajudar sua operação neste momento.
            </p>

            <div className="mt-8 grid gap-4">
              <input className="input-field" name="nome" placeholder="Nome" required />
              <input className="input-field" name="empresa" placeholder="Empresa" required />
              <input className="input-field" name="whatsapp" placeholder="WhatsApp" required />
              <input className="input-field" type="email" name="email" placeholder="E-mail" required />
              <input className="input-field" name="segmento" placeholder="Segmento de atuação" />
              <select className="input-field" name="faturamento" defaultValue="">
                <option value="" disabled>Faturamento mensal aproximado</option>
                <option>Até R$ 30 mil</option>
                <option>R$ 30 mil a R$ 100 mil</option>
                <option>R$ 100 mil a R$ 300 mil</option>
                <option>Acima de R$ 300 mil</option>
              </select>
              <textarea
                className="input-field min-h-[130px]"
                name="desafio"
                placeholder="Principal desafio hoje"
              />
            </div>

            <button
              type="submit"
              className="green-cta mt-6 w-full rounded-full px-6 py-4 text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-0.5"
            >
              Enviar solicitação
            </button>

            <p className="mt-5 text-sm leading-6 text-black/55">
              Nossa equipe analisará suas informações e entrará em contato para entender se conseguimos ajudar sua operação neste momento.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function FloatingWhatsapp() {
  return (
    <a
      href={whatsappLink}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-sz4-green px-5 py-4 text-sm font-black text-white shadow-greenGlow transition hover:-translate-y-1"
      aria-label="Falar com especialista pelo WhatsApp"
    >
      <MessageCircle size={20} />
      <span className="hidden sm:inline">Falar com especialista</span>
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-12">
      <div className="section-container flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Image
            src="/sz4-logo.png"
            alt="SZ4 Growth Marketing"
            width={150}
            height={80}
            className="h-14 w-auto rounded bg-white px-2 py-1"
          />
          <p className="mt-4 max-w-md text-sm leading-6 text-sz4-muted">
            Marketing, vendas, CRM, automações e tecnologia para crescimento previsível.
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-white/65">
          <a href="#diagnostico" className="hover:text-white">Diagnóstico</a>
          <a href="#metodo" className="hover:text-white">Método</a>
          <a href="#automacao" className="hover:text-white">Automação</a>
          <a href="#contato" className="hover:text-white">CRM</a>
          <a href={whatsappLink} className="hover:text-white">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <main>
      <div className="noise" />
      <Header />
      <Hero />
      <Problem />
      <Method />
      <Automation />
      <Diagnostic />
      <Authority />
      <Contact />
      <Footer />
      <FloatingWhatsapp />
    </main>
  );
}
