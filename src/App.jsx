import './App.css'
// import Form from './component/Form'
// import FormByCustomHook from './component/FormByCustomHook'
// import FormByRef from './component/FormByRef'
// import FormByState from './component/FormByState'
import FormReuse from './component/FormReuse'
import GrandFather from './tree/GrandFather';

function App() {
  const inputList = ["name", "email", "password"];
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(e.target.name.value);
    console.log(e.target.email.value);
    console.log(e.target.password.value);
  }
  const inputList2 = ["father", "mother"];
  const handleSubmit2 = (e) => {
    e.preventDefault();
    console.log(e.target.father.value);
    console.log(e.target.mother.value);
  }
  return (
    <>
      {/* <Form/> */}
      {/* <FormByState/> */}
      {/* <FormByRef/> */}
      {/* <FormByCustomHook/> */}

      {/* <FormReuse data={inputList} formName="First" handleSubmit={handleSubmit}>
        <p>This is first reuseable Form</p>
      </FormReuse>
      <hr />
      <FormReuse data={inputList2} formName="second" handleSubmit={handleSubmit2}>
        <p>Enter Your Father and mother name</p>
      </FormReuse> */}

      <GrandFather/>
    </>
  )
}

export default App
