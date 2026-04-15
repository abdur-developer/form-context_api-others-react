import React from 'react';

function FormReuse({ formName, data, handleSubmit, children}) {
    return (
        <form onSubmit={handleSubmit}>
            <h3>{formName} Form</h3>
            {children}
            {data.map((name) => {
                return <Input type="text" name={name} placeholder={`Enter value of ${name}`} />
            })}
            <button type='submit'>Submit</button>
        </form>
    );
}

const Input = ({ type, name, placeholder }) => {
    // console.log("input: ",name);
    return (
        <div className="">
            <input type={type} name={name} placeholder={placeholder} />
        </div>
    );
}

export default FormReuse;