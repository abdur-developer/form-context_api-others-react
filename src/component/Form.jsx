import { useState } from "react";

function Form() {
    const [inputData, setInputData] = useState({});
    const [error, setError] = useState("");
    const handleSubmit = e => {
        e.preventDefault();
        const inName = e.target.name.value.trim();
        const inEmail = e.target.email.value.trim();
        const inPass = e.target.password.value.trim();

        if (inName && inEmail && inPass) {
            setInputData({
                name: inName,
                email: inEmail,
                pass: inPass
            });
            setError("");
        } else {
            setInputData({});
            setError("All input are required");
        }
    }

    return (
        <div>
            {
                Object.keys(inputData).length !== 0 && <p style={{ color: "#00792e" }}>
                    Name: {inputData.name} <br />
                    Email: {inputData.email} <br />
                    Pass: {inputData.pass}
                </p>
            }
            {error && <p style={{ color: "#ff2200" }}>{error}</p>}
            <h1>Form Data</h1>
            <form onSubmit={handleSubmit}>
                <input type="name" name="name" />
                <br />
                <input type="email" name="email" />
                <br />
                <input type="password" name="password" />
                <br />
                <br />
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default Form;