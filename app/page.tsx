import VideoCard from "@/components/VideoCard";
import Counter from "@/components/Counter";
import ContactForm from "@/components/ContactForm";
import WhatsAppFloat from "@/components/WhatsAppFloat";

// ─── Data ──────────────────────────────────────────────────────────────────

const dvds = [
  {
    title: "Tarcísio do Acordeon - Tarcísio Sessions",
    thumbnail: "/images/Tarcisio.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=mHRUkSaIm98",
  },
  {
    title: "Fabinho Testado - Testando Seu Coração",
    thumbnail: "/images/Fabinho.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=84vj-wAXwMY",
  },
  {
    title: "Túlio Duarte - 500 Km de Forró",
    thumbnail: "/images/Tulio.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=oZlQDVP-944",
  },
  {
    title: "Túlio Duarte - Nordestinamente",
    thumbnail: "/images/Tulio-2.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=wnbFMULf_6s",
  },
  {
    title: "Guilherme Ferri - Pronto Para o After",
    thumbnail: "/images/Guilherme.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=VX8_sxtRU6g",
  },
];

const videoclipes = [
  {
    title: "Fabinho Testado",
    thumbnail: "/images/Fabinho-2.jpg",
    youtubeUrl: "http://youtube.com/watch?v=ramzyY8xRow",
  },
  {
    title: "Josué Bom de Faixa",
    thumbnail: "/images/Josue.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=YZV3S63tg9Y",
  },
  {
    title: "Desejo de Menina",
    thumbnail: "/images/Desejo.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=8Q4fjaGV2hY",
  },
];

const stats = [
  { from: 1, to: 3, duration: 2000, prefix: "", suffix: "", label: "anos de mercado" },
  { from: 36, to: 100, duration: 5000, prefix: "+", suffix: "", label: "produções entregues<br/>no show business" },
  { from: 170, to: 300, duration: 5000, prefix: "+", suffix: "", label: "milhões de views<br/>geradas" },
];

// ─── Page ───────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-[80vh] md:min-h-screen flex items-start overflow-hidden bg-black">
        {/* YouTube background video */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <iframe
            className="absolute w-[300%] h-[300%] -top-[100%] -left-[100%] md:w-[177.77vh] md:h-full md:top-0 md:left-1/2 md:-translate-x-1/2"
            src="https://www.youtube-nocookie.com/embed/X8CA5xyBgJI?controls=0&rel=0&playsinline=1&autoplay=1&mute=1&loop=1&playlist=X8CA5xyBgJI&cc_load_policy=0"
            allow="autoplay; encrypted-media"
            title="DEMO REEL - MARRA MUSIC"
          />
        </div>

        {/* Hero content */}
        <div className="relative z-20 flex flex-col gap-5 px-8 md:px-16 pt-12 md:pt-16 w-full md:w-1/2">
          <img
            src="/images/Logo-Marra_Music.png"
            alt="Marra Music"
            className="w-28 md:w-32"
          />
          <div className="flex flex-col gap-4">
            <p
              className="text-white text-sm md:text-base tracking-widest leading-relaxed"
              style={{ fontFamily: "var(--font-monument)", fontWeight: 500 }}
            >
              A produtora por trás de DVDs, EPs e videoclipes com direção,
              estética e visão de mercado.
            </p>
            <a
              href="#formulario"
              className="self-start md:self-start border border-white text-white px-5 py-2 text-xs uppercase tracking-widest rounded-full transition-all hover:bg-white hover:text-black flex items-center gap-2"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 512 512">
                <path d="M504 256c0 137-111 248-248 248S8 393 8 256 119 8 256 8s248 111 248 248zm-143.6-28.9L288 302.6V120c0-13.3-10.7-24-24-24h-16c-13.3 0-24 10.7-24 24v182.6l-72.4-75.5c-9.3-9.7-24.8-9.9-34.3-.4l-10.9 11c-9.4 9.4-9.4 24.6 0 33.9L239 404.3c9.4 9.4 24.6 9.4 33.9 0l132.7-132.7c9.4-9.4 9.4-24.6 0-33.9l-10.9-11c-9.5-9.5-25-9.3-34.3.4z" />
              </svg>
              Saiba mais
            </a>
          </div>
        </div>
      </section>

      {/* ── DVD / EPS ────────────────────────────────────────────────── */}
      <section className="bg-black py-4">
        {/* Outline section title */}
        <div className="flex justify-center items-center min-h-[12vh] md:min-h-[25vh] overflow-hidden">
          <h2
            className="text-outline text-[2.6rem] md:text-[10rem] tracking-widest select-none whitespace-nowrap"
            style={{ fontFamily: "var(--font-monument)", fontWeight: 500 }}
          >
            DVD / EPS
          </h2>
        </div>

        {/* Video grid */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-10">
            {dvds.map((v) => (
              <VideoCard key={v.youtubeUrl} {...v} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Videoclipes ──────────────────────────────────────────────── */}
      <section className="bg-black py-4">
        <div className="flex justify-center items-center min-h-[12vh] md:min-h-[25vh] overflow-hidden">
          <h2
            className="text-outline text-[2.6rem] md:text-[10rem] tracking-widest select-none whitespace-nowrap"
            style={{ fontFamily: "var(--font-monument)", fontWeight: 500 }}
          >
            VIDEOCLIPES
          </h2>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-10 pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-10">
            {videoclipes.map((v) => (
              <VideoCard key={v.youtubeUrl} {...v} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact / Form ───────────────────────────────────────────── */}
      <section
        id="formulario"
        className="relative min-h-[87vh] flex items-center justify-center py-16 px-4 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/bg-site.webp')" }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left: CTA heading + contact info */}
          <div className="flex flex-col gap-8">
            {/* "BORA TROCAR IDEIAS!" */}
            <div className="flex flex-wrap gap-2 md:gap-3">
              {["BORA", "TROCAR", "IDEIAS!"].map((word, i) => (
                <h2
                  key={word}
                  className={`text-white text-[2.5em] md:text-[50px] leading-none ${
                    i === 2 ? "font-bold" : "font-normal"
                  }`}
                  style={{ fontFamily: "var(--font-monument)" }}
                >
                  {word}
                </h2>
              ))}
            </div>

            {/* Contact info */}
            <div className="flex flex-col gap-4">
              <div>
                <p
                  className="text-white text-sm font-normal tracking-wide"
                  style={{ fontFamily: "var(--font-monument)" }}
                >
                  Informações:
                </p>
                <p
                  className="text-white text-sm mt-1"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Fale com a gente pelos contatos abaixo ou mande sua mensagem
                  direto pelo formulário.
                </p>
              </div>

              <div className="flex flex-wrap gap-6">
                <div>
                  <p
                    className="text-white text-xs tracking-wide"
                    style={{ fontFamily: "var(--font-monument)" }}
                  >
                    TELEFONE:
                  </p>
                  <p
                    className="text-white text-sm"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    (87) 98816-5455
                  </p>
                </div>
                <div>
                  <p
                    className="text-white text-xs tracking-wide"
                    style={{ fontFamily: "var(--font-monument)" }}
                  >
                    E-MAIL:
                  </p>
                  <p
                    className="text-white text-sm"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    contato@marrafilms.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <ContactForm />
        </div>
      </section>

      {/* ── About + Stats ────────────────────────────────────────────── */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Text */}
          <div className="flex flex-col gap-6">
            <h2
              className="text-black text-xl md:text-2xl font-medium tracking-wide"
              style={{ fontFamily: "var(--font-monument)" }}
            >
              O que Marra faz?
            </h2>
            <div
              className="text-[#363636] text-sm md:text-base leading-relaxed space-y-3"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              <p>
                Marra Music é uma produtora audiovisual especializada em projetos
                do mercado musical.
              </p>
              <p>
                Trabalhamos lado a lado com artistas, produtores e empresários,
                transformando ideias em DVDs, EPs e videoclipes, com direção e
                propósito. Com 3 anos de mercado, a Marra Music se tornou
                referência no setor musical, atendendo diferentes regiões do
                Brasil.
              </p>
              <p>
                Já são centenas de projetos entregues e milhares de horas
                dedicadas ao show business, ajudando a elevar carreiras,
                posicionar artistas e marcar território no mercado.
              </p>
              <p>
                Seu projeto visual não é só estética.{" "}
                <strong>É posicionamento.</strong> E a Marra Music entrega os
                dois.
              </p>
            </div>
            <a
              href="https://wa.me/5587988165455"
              target="_blank"
              rel="noopener noreferrer"
              className="self-start border border-black text-black px-6 py-2 text-xs uppercase tracking-widest rounded-full transition-all hover:bg-black hover:text-white"
              style={{ fontFamily: "var(--font-montserrat)", fontWeight: 500 }}
            >
              QUERO PRODUZIR COM A MARRA
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-col gap-8 md:-translate-y-9">
            {stats.map((s) => (
              <Counter key={s.label} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── WhatsApp CTA ─────────────────────────────────────────────── */}
      <section className="bg-[#161616] min-h-[55vh] flex flex-col items-center justify-center gap-6 px-6 text-center py-16">
        <svg
          className="w-24 h-24 md:w-28 md:h-28"
          fill="#25D366"
          viewBox="0 0 448 512"
        >
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
        </svg>
        <p
          className="text-white text-sm md:text-base max-w-sm"
          style={{ fontFamily: "var(--font-montserrat)", fontWeight: 500 }}
        >
          Clique no botão abaixo e fale com o time de especialistas da Marra.
        </p>
        <a
          href="https://wa.me/5587988165455"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-white text-white px-8 py-3 text-xs uppercase tracking-widest rounded-full transition-all hover:bg-white hover:text-black"
          style={{ fontFamily: "var(--font-montserrat)", fontWeight: 500 }}
        >
          FALE CONOSCO NO WHATSAPP.
        </a>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="bg-black border-t border-white/10 py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <img
              src="/images/Logo-Marra_Music.png"
              alt="Marra Music"
              className="w-16"
            />
            <p
              className="text-white text-xs text-center md:text-left"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Marra Music ©2026 Todos os direitos reservados.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span
              className="text-white text-xs"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Nosso instagram:
            </span>
            <a
              href="https://www.instagram.com/marramusic"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-pink-400 transition-colors"
              aria-label="Instagram Marra Music"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 448 512">
                <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <WhatsAppFloat />
    </>
  );
}
