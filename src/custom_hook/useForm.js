import { useState } from "react";

export function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setValues(() => ({...values, [name]: value}));
    console.log(values);
  };

  // reset form
  const resetForm = () => setValues(initialValues);

  return {values, handleChange, resetForm};
}