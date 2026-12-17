import style from "./layout.module.css";
import Link from "next/link";
import "./globals.css";
import Footer from "../ui/footer/footer";
import ButtonTema from "../ui/theme-toggle/theme-toggle";

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className={style.header}>
          <div className={style.cardContainer}>
            <Link className={style.card} href="/">
              <p>Inicio</p>
            </Link>
            <Link className={style.card} href="/alunos">
              <p>Alunos</p>
            </Link>
            <Link className={style.card} href="/cursos">
              <p>Cursos</p>
            </Link>
            <Link className={style.card} href="/professores">
              <p>Professores</p>
            </Link>
            <Link className={style.card} href="/informacoes">
              <p>Informações</p>
            </Link>
          </div>
          <div>
            <ButtonTema></ButtonTema>
          </div>
        </header>
        <main className={style.main}>{children}</main>
        <Footer className={style.footer} />
      </body>
    </html>
  );
}
