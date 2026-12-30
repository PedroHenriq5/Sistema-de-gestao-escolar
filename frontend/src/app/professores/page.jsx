"use client";

import { useState, useEffect } from "react";
import ProfessorCard from "../../components/ProfessorCard";
import styles from "./page.module.css"
import CreateSection from "@/ui/CreateSections/CreateSection"

export default function Page() {
    const [professores, setProfessores] = useState([]);

    async function PageCreateProfessores(dados) {
        try{
            const resposta = await fetch("http://localhost:3001/professores", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dados)
            });

            if(!resposta.ok){
                throw new Error("Erro ao cadastrar o professor")
            };

            const professorCadastrado = resposta.json();

            setProfessores((prevProfessores) => [
                ...prevProfessores,
                professorCadastrado
        ])


        } catch(error){
            console.log(error);
            throw error;
        }
    }

    useEffect(() => {
        async function buscarProfessor() {
            try {
                const resposta = await fetch("http://localhost:3001/professores");

                if (!resposta.ok) {
                    throw new Error("Erro na busca dos professores");
                }

                const data = await resposta.json();

                setProfessores(data);
            }
            catch (error) {
                console.error(error);
            }
        }

        buscarProfessor();
    }, []);

    return (
        <main className={styles.container}>
            <CreateSection
                className={styles.createSection}
                title="Cadastrar Professor"
                description="Preencha os campos abaixo para cadastrar um novo Professor."
                fields={[
                    {
                        name: "Nome",
                        label: "Nome do professor",
                        placeholder: "Exemplo: Jose Marcos",
                        required: true
                    },
                    {
                        name: "CPF",
                        label: "CPF",
                        placeholder: "Exemplo: 123.456.789-00",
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
                        name: "Telefone",
                        label: "Telefone",
                        placeholder: "Exemplo: (11) 91234-5678",
                        required: true
                    },
                    {
                        name:"Area",
                        label: "Area de atuação",
                        placeholder: "Cibersegurança",
                        required: true
                    }
                ]}
                onSubmit={PageCreateProfessores}
            />

            <section className={styles.lista}>
                {professores.map((professor) => (
                    <ProfessorCard
                        key={professor.id}
                        professor={professor}
                    />
                ))}
            </section>
        </main>
    );
}
