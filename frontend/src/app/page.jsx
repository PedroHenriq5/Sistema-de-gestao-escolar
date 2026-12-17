import Link from 'next/link';
import Style from './page.module.css';
import { ArrowRight, Book, Users } from 'lucide-react';

export default function Page() {
  return (
    <section className={Style.containerCards}>
      <div className={Style.card}>
        <Users className={Style.icon} />
        <h2>Alunos</h2>
        <p>Cadastro e gerenciamento de alunos</p>
        <Link className={Style.link} href="/alunos">
          Acessar alunos 
          <ArrowRight size={18}/>
        </Link>
      </div>

      <div className={Style.card}>
        <Book className={Style.icon} />
        <h2>Cursos</h2>
        <p>Gerenciar cursos</p>
        <Link className={Style.link} href="/cursos">
          Acessar cursos
          <ArrowRight size={18}/>
        </Link>
      </div>

      <div className={Style.card}>
        <Users className={Style.icon} />
        <h2>Professores</h2>
        <p>Cadastro e gerenciamento de professores</p>
        <Link className={Style.link} href="/professores">
          Acessar professores
          <ArrowRight size={18}/>
        </Link>
      </div>
    </section>
  );
}
