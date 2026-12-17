"use client";
import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import Button from '../button/button';
import style from "./theme-toggle.module.css";

export default function AlterarTema() {
    const [tema, setTema] = useState("light");

    useEffect(() => {
        const temaSalvo = localStorage.getItem('tema');        
        const temaInicial = temaSalvo || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        document.documentElement.setAttribute("data-theme", temaInicial);

        Promise.resolve().then(() => setTema(temaInicial));
    }, []);

    function TemaAlterado() {
        const temaNovo = tema === 'light' ? 'dark' : 'light';
        setTema(temaNovo);
        document.documentElement.setAttribute('data-theme', temaNovo);
        localStorage.setItem('tema', temaNovo);   
    }
  return (
    <Button className={style.themeToggle} onClick={TemaAlterado} aria-label="Alternar tema" title="Alternar tema">
      {tema === 'light' ? <Moon size={20} /> : <Sun size={20} />}
    </Button>
  );
}