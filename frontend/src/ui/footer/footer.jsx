"use client";
import Link from "next/link";
import style from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={style.footer}>
      <p>© Criado pelo <Link className={style.footerLink} href="https://github.com/PedroHenriq5">Pedro Henrique</Link> afins educacionais.</p>
    </footer>
  );
} 