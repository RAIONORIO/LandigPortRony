export default function Resume() {
  return (
    <section className="min-h-screen bg-[#0B0B0D] text-white px-6 md:px-16 py-24">

      {/* TÍTULO */}
      <h1 className="text-5xl md:text-6xl font-bold mb-16 text-[#F2E4DC]">
        Resume
      </h1>

      <div className="grid md:grid-cols-2 gap-16">

        {/* 🧠 SKILLS */}
        <div>

          <h2 className="text-2xl font-semibold mb-8 text-[#D9B8A5]">
            Skills
          </h2>

          <ul className="space-y-4">

            {[
              "Java / Spring Boot",
              "Node.js",
              "APIs REST",
              "Arquitetura de sistemas",
              "AWS (S3, Lambda)",
              "PostgreSQL",
              "Git"
            ].map((skill, i) => (
              <li
                key={i}
                className="bg-white/5 border border-white/10 px-5 py-3 rounded-lg backdrop-blur-md hover:bg-white/10 transition"
              >
                {skill}
              </li>
            ))}

          </ul>

        </div>

        {/* 💼 EXPERIÊNCIA */}
        <div>

          <h2 className="text-2xl font-semibold mb-8 text-[#D9B8A5]">
            Experiência
          </h2>

          <div className="space-y-8">

            <div className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-md">
              <h3 className="text-lg font-semibold text-[#F2E4DC]">
                Desenvolvedor Back-End Sênior
              </h3>
              <p className="text-[#BFA18F] mt-2">
                Desenvolvimento de APIs, integrações e sistemas escaláveis
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-md">
              <h3 className="text-lg font-semibold text-[#F2E4DC]">
                Projetos corporativos
              </h3>
              <p className="text-[#BFA18F] mt-2">
                Atuação em ambientes com alta demanda e foco em performance
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}