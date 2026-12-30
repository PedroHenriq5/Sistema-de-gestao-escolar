"use client";

import { useState, useEffect } from "react";
import AlunoCard from "@/components/AlunoCard";
import CreateSection from "@/ui/CreateSections/CreateSection";
import styles from "./page.module.css";

export default function PageConsultAlunos() {
    const [alunos, setAlunos] = useState([]);

    useEffect(() => {
        async function buscarAlunos() {
            try {
                const resposta = await fetch("http://localhost:3001/alunos");

                if (!resposta.ok) {
                    throw new Error("Erro na busca dos alunos");
                }

                const dados = await resposta.json();
                setAlunos(dados);

            } catch (error) {
                console.error("Erro ao buscar alunos:", error);
            }
        }

        buscarAlunos();
    }, []);

    async function CreateAlunos(dados) {
        try {
            const resposta = await fetch("http://localhost:3001/alunos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dados)
            });

            if (!resposta.ok) {
                throw new Error("Erro ao cadastrar aluno");
            }

            const alunoCadastrado = await resposta.json();

            setAlunos((prevAlunos) => [
                ...prevAlunos,
                alunoCadastrado
            ]);

        } catch (error) {
            console.error("Erro ao cadastrar aluno:", error);
            throw error;
        }
    }

    return (
        <main className={styles.container}>

            <CreateSection
                className={styles.createSection}
                title="Cadastrar Aluno"
                description="Preencha os campos abaixo para cadastrar um novo aluno."
                fields={[
                    {
                        name: "nome",
                        label: "Nome do Aluno",
                        placeholder: "Exemplo: Pedro Henrique",
                        required: true
                    },
                    {
                        name: "curso",
                        label: "Curso",
                        placeholder: "Exemplo: Engenharia de Software",
                        required: true
                    },
                    {
                        name: "email",
                        label: "Email",
                        type: "email",
                        placeholder: "Exemplo: pedro@example.com",
                        required: true
                    },
                    {
                        name: "cpf",
                        label: "CPF",
                        placeholder: "Exemplo: 123.456.789-00",
                        required: true
                    },
                    {
                        name: "telefone",
                        label: "Telefone",
                        placeholder: "Exemplo: (11) 91234-5678",
                        required: true
                    }
                ]}
                onSubmit={CreateAlunos}
            />

            <section className={styles.lista}>
                {alunos.map((aluno) => (
                    <AlunoCard
                        key={aluno.id}
                        aluno={aluno}
                    />
                ))}
            </section>

        </main>
    );
}
