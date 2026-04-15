import { useRef } from "react";

function FormByRef() {
    const nameRef = useRef(null);
    const emailRef = useRef(null);

    // Focus name input
    const handleFocus = () => {
        nameRef.current.focus();
    };

    // Submit form
    const handleSubmit = (e) => {
        e.preventDefault();

        const name = nameRef.current.value;
        const email = emailRef.current.value;

        console.log("Name:", name);
        console.log("Email:", email);
        // console.log("Name:", nameRef.current);
        // console.log("Email:", emailRef.current);
    };

    // Clear inputs
    const handleClear = () => {
        nameRef.current.value = "";
        emailRef.current.value = "";
    };

    return (
        <div>
            <h2>useRef Form Example</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <input ref={nameRef} type="text" placeholder="Enter Name" />
                    <br />
                    <input ref={emailRef} type="email" placeholder="Enter Email" />
                </div>

                <br />

                <button type="submit">Submit</button>
                <button type="button" onClick={handleClear}>Clear</button>
                <button type="button" onClick={handleFocus}>Focus Name</button>
            </form>
        </div>
    );
}

export default FormByRef;   