"use client";

import Button from "../button/button";
import styles from "./CreateSection.module.css";

export default function CreateSection({
    title,
    description,
    fields,
    onSubmit,
    className = ""
}) {

    async function handleSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);
        const data= {};

        fields.forEach((field) => {
            data[field.name] = String(formData.get(field.name) ?? "");
        });

        try {
            await onSubmit(data);
            form.reset();

        } catch (error) {
            console.error("Erro no cadastro:", error);
        }   
    }

    return (
        <section className={`${styles.container} ${className}`}>
            <header className={styles.header}>
                <h1>{title}</h1>
                {description && <p>{description}</p>}
            </header>

                <form className={styles.form} onSubmit={handleSubmit}>
                    {fields.map((field) => (
                        <div key={field.name}>
                            <label htmlFor={field.name}>
                                {field.label}:
                            </label>

                            {field.type === "select" ? (
                                <select
                                    name={field.name}
                                    id={field.name}
                                    required={field.required ?? true}
                                >
                                    <option value="" disabled selected>Selecione uma opção</option>

                                    {field.options.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                <input
                                    type={field.type ?? "text"}
                                    name={field.name}
                                    id={field.name}
                                    placeholder={field.placeholder}
                                    min={field.min}
                                    max={field.max}
                                    step={field.step}
                                    required={field.required ?? true}
                                />
)}
                        </div>
                    ))}

                    <Button className={styles.submitButton} type="submit">
                        Cadastrar
                    </Button>
                </form>
        </section>
    );
}
