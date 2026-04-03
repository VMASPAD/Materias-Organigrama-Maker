import Link from "next/link";
import LandingAnimations from "./components/LandingAnimations";

export default function Home() {
  return (
    <LandingAnimations>
      <div className="hero-gradient relative overflow-hidden">
        {/* Grain overlay */}
        <div className="grain-overlay" />

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="particle absolute rounded-full"
              style={{
                width: `${8 + i * 4}px`,
                height: `${8 + i * 4}px`,
                background: `rgba(212, 168, 67, ${0.08 + i * 0.02})`,
                top: `${15 + i * 12}%`,
                left: `${10 + i * 14}%`,
              }}
            />
          ))}
        </div>

        {/* ===== HERO ===== */}
        <section
          id="hero"
          className="landing-section flex flex-col items-center text-center"
          style={{ paddingTop: "140px", paddingBottom: "100px" }}
        >
          <p className="hero-label text-label mb-6">
            Visualizador de Planes de Estudio
          </p>

          <h1 className="hero-title heading-xl max-w-4xl mb-6">
            Organiza tus{" "}
            <span className="text-gradient">materias</span> de forma visual
          </h1>

          <p className="hero-subtitle text-body max-w-2xl mb-10">
            Creá árboles conceptuales, organigramas y diagramas de
            correlatividades de tu facultad. Arrastrá, conectá, agregá notas y
            exportá a PDF — todo en un editor interactivo.
          </p>

          <div className="hero-actions flex flex-col sm:flex-row gap-4 mb-16">
            <Link href="/editor" className="cta-button">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Abrir Editor
            </Link>
            <a href="#features" className="cta-button-outline">
              Conocer más
            </a>
          </div>

          {/* Hero visual — mini diagram preview */}
          <div className="hero-visual w-full max-w-3xl">
            <div
              className="relative rounded-2xl overflow-hidden border border-[var(--border-subtle)]"
              style={{
                background: "var(--bg-secondary)",
                boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
              }}
            >
              {/* Fake editor UI */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border-subtle)]">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-4 text-xs text-[var(--text-muted)] font-mono">
                  organigrama-editor
                </span>
              </div>
              <div className="p-8 flex items-center justify-center" style={{ minHeight: "280px" }}>
                {/* Mini diagram representation */}
                <div className="flex flex-col items-center gap-6">
                  <div className="px-5 py-3 rounded-lg border-2 border-[var(--accent)] bg-[var(--accent-glow)] text-sm font-semibold text-[var(--accent-light)]">
                    Matemática I
                  </div>
                  <div className="w-px h-6 bg-[var(--text-muted)]" />
                  <div className="flex gap-8">
                    <div className="flex flex-col items-center gap-6">
                      <div className="px-5 py-3 rounded-lg border border-[var(--sem-1)] bg-[rgba(74,158,255,0.08)] text-sm font-medium text-[var(--sem-1)]">
                        Álgebra
                      </div>
                      <div className="w-px h-6 bg-[var(--text-muted)]" />
                      <div className="px-5 py-3 rounded-lg border border-[var(--sem-3)] bg-[rgba(245,158,11,0.08)] text-sm font-medium text-[var(--sem-3)]">
                        Álgebra II
                      </div>
                    </div>
                    <div className="flex flex-col items-center gap-6">
                      <div className="px-5 py-3 rounded-lg border border-[var(--sem-2)] bg-[rgba(34,197,94,0.08)] text-sm font-medium text-[var(--sem-2)]">
                        Análisis I
                      </div>
                      <div className="w-px h-6 bg-[var(--text-muted)]" />
                      <div className="px-5 py-3 rounded-lg border border-[var(--sem-4)] bg-[rgba(239,68,68,0.08)] text-sm font-medium text-[var(--sem-4)]">
                        Análisis II
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FEATURES ===== */}
        <section
          id="features"
          className="features-section landing-section"
        >
          <div className="text-center mb-16">
            <p className="features-title text-label mb-4">Características</p>
            <h2 className="features-title heading-lg">
              Todo lo que necesitás
            </h2>
            <hr className="divider-line mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="feature-card">
              <div className="w-12 h-12 rounded-xl bg-[var(--accent-glow)] border border-[var(--accent-border)] flex items-center justify-center mb-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                </svg>
              </div>
              <h3 className="heading-md mb-3">Editor Visual</h3>
              <p className="text-body text-sm">
                Arrastrá y soltá materias en el canvas. Conectá correlativas
                con un clic. Agregá notas y cambiá colores por cuatrimestre.
              </p>
            </div>

            {/* Card 2 */}
            <div className="feature-card">
              <div className="w-12 h-12 rounded-xl bg-[var(--accent-glow)] border border-[var(--accent-border)] flex items-center justify-center mb-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </div>
              <h3 className="heading-md mb-3">Exportar a PDF</h3>
              <p className="text-body text-sm">
                Generá un documento PDF estructurado con las materias
                organizadas por cuatrimestre, estado y correlatividades.
              </p>
            </div>

            {/* Card 3 */}
            <div className="feature-card">
              <div className="w-12 h-12 rounded-xl bg-[var(--accent-glow)] border border-[var(--accent-border)] flex items-center justify-center mb-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </div>
              <h3 className="heading-md mb-3">Importar con IA</h3>
              <p className="text-body text-sm">
                Usá cualquier IA con nuestra skill incluida para convertir
                listas de materias en un JSON compatible y generá el diagrama
                automáticamente.
              </p>
            </div>
          </div>
        </section>

        {/* ===== HOW IT WORKS ===== */}
        <section className="steps-section landing-section">
          <div className="text-center mb-16">
            <p className="steps-title text-label mb-4">Cómo funciona</p>
            <h2 className="steps-title heading-lg">
              En tres simples pasos
            </h2>
            <hr className="divider-line mx-auto mt-4" />
          </div>

          <div className="max-w-2xl mx-auto flex flex-col gap-10">
            {/* Step 1 */}
            <div className="step-item flex items-start gap-6">
              <div className="step-number">1</div>
              <div>
                <h3 className="heading-md mb-2">Creá tu diagrama</h3>
                <p className="text-body text-sm">
                  Abrí el editor, agregá las materias de tu carrera y
                  conectalas según sus correlatividades. Podés arrastrar,
                  editar y agregar notas libremente.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="step-item flex items-start gap-6">
              <div className="step-number">2</div>
              <div>
                <h3 className="heading-md mb-2">Organizá automáticamente</h3>
                <p className="text-body text-sm">
                  Usá el auto-layout para ordenar las materias de forma
                  jerárquica. Cambiá entre vista vertical u horizontal con un
                  clic.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="step-item flex items-start gap-6">
              <div className="step-number">3</div>
              <div>
                <h3 className="heading-md mb-2">Exportá y compartí</h3>
                <p className="text-body text-sm">
                  Descargá tu organigrama como PDF con formato de lista
                  organizada. También podés exportar e importar en JSON para
                  compartirlo o editarlo con IA.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="cta-section landing-section" style={{ paddingBottom: "140px" }}>
          <div className="cta-section-content text-center max-w-2xl mx-auto p-12 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-glow)]">
            <h2 className="heading-lg mb-4">
              Empezá a <span className="text-gradient">organizar</span>
            </h2>
            <p className="text-body mb-8">
              No necesitás cuenta ni configuración. Abrí el editor y empezá
              a construir tu organigrama de materias ahora mismo.
            </p>
            <Link href="/editor" className="cta-button">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Ir al Editor
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[var(--border-subtle)] py-8 px-6 text-center">
          <p className="text-sm text-[var(--text-muted)]">
            Materias Organigrama Maker — Proyecto open source para la
            comunidad universitaria
          </p>
          <p>Developed by <a href="https://github.com/VMASPAD">VMASPAD</a> with ❤️</p>
        </footer>
      </div>
    </LandingAnimations>
  );
}
