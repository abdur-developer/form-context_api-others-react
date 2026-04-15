import { useState } from "react";

function FormByState() {
    const [inputData, setInputData] = useState({});
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = e => {
        e.preventDefault();

        if (name && email && pass) {
            setInputData({
                name: name,
                email: email,
                pass: pass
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
                <input type="name" name="name" onChange={(e) => setName(e.target.value.trim())}/>
                <br />
                <input type="email" name="email" onChange={(e) => setEmail(e.target.value.trim())}/>
                <br />
                <input type="password" name="password" onChange={(e) => setPass(e.target.value.trim())}/>
                <br />
                <br />
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default FormByState;   