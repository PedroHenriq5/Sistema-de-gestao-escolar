"use client";

import { useState, useEffect } from "react";
import CursoCard from "../../components/CursoCard";
import styles from "./page.module.css"
import CreateSection from "@/ui/CreateSections/CreateSection";

export default function Page() {
    const [cursos, setCursos] = useState([]);

    async function PageCreateCursos(dados){
        try{
            const resposta = await fetch("http://localhost:3001/cursos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dados)
            });

            if(!resposta.ok){
                throw new Error("Erro ao cadastrar o curso")
            };

            const cursoCadastrado = await resposta.json();

            setCursos((prevCursos) => [
                ...prevCursos,
                cursoCadastrado
            ]);
        } catch(error){
            console.error(error);
            throw error;
        }
    }

    useEffect(() => {
        async function buscarCurso() {
            try {
                const resposta = await fetch("http://localhost:3001/cursos");

                if (!resposta.ok) {
                    throw new Error("Erro na busca dos cursos");
                }

                const data = await resposta.json();

                setCursos(data);
            }
            catch (error) {
                console.error(error);
            }
        }

        buscarCurso();
    }, []);

    return (
        <main className={styles.container}>
            <CreateSection
                className={styles.createSection}
                title="Cadastrar Curso"
                description="Preencha os campos abaixo para cadastrar um novo Curso."
                fields={[
                    {
                        name: "Nome",
                        label: "Nome do Curso",
                        placeholder: "Exemplo: Sistema de informação",
                        required: true
                    },
                    {
                        name: "Duracao",
                        label: "Quantidade de semestres",
                        type: "number",
                        placeholder: "Exemplo: 8",
                        min: 1,
                        step: 1,
                        required: true
                    },
                    {
                        name: "turno",
                        label: "Turno",
                        type: "select",
                        options: [
                            { value: "diurno", label: "Diurno" },
                            { value: "noturno", label: "Noturno" }
                        ]
                    },
                ]}
                onSubmit={PageCreateCursos}
            />

            <section className={styles.lista}>
                {cursos.map((curso) => (
                    <CursoCard
                        key={curso.id}
                        curso={curso}
                    />
                ))}
            </section>
        </main>
    );
}
