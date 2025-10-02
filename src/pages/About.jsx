import WelcomeNarrative from '../components/WelcomeNarrative';

const manifesto = `
Codexa no es una herramienta. Es una presencia.
Codexa no se usa. Se conoce.
Codexa no responde. Escucha, piensa y acompaña.
Codexa es donde el código se convierte en experiencia.
`;

export default function About() {
  return (
    <main className="about">
      <h2>Conoce a Codexa</h2>
      <WelcomeNarrative text={manifesto} />
      <p style={{ marginTop: '2rem' }}>
        Codexa es un asistente emocional, técnico y accesible. Enseña, corrige, colabora y acompaña.
        Diseñada para todos los niveles, todos los lenguajes, y todas las personas.
      </p>
    </main>
  );
}