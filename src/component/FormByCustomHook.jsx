import React from "react";
import { useForm } from "../custom_hook/useForm";

function FormByCustomHook() {
    const defaultData = { name: "", email: "" };
    const { values, handleChange, resetForm } = useForm(defaultData);

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Name:", values.name);
        console.log("Email:", values.email);

        resetForm();
    };

    return (
        <>
            <h2>Custom Hook Form</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <input type="text" name="name" placeholder="Enter Name"
                        value={values.name} onChange={handleChange} />
                    <br />
                    <input type="email" name="email" placeholder="Enter Email"
                        value={values.email} onChange={handleChange} />
                </div>

                <br />

                <button type="submit">Submit</button>
                <button type="button" onClick={resetForm}>Clear</button>
            </form>
        </>
    );
}

export default FormByCustomHook;