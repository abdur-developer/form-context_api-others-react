import React, { createContext, useState } from 'react';
import Father from './Father';
import Aunty from './Aunty';
import FormReuse from '../component/FormReuse';

export const Sompotti = createContext();
function GrandFather() {
    const [sompotti, setSompotti] = useState("Sona");

    const handleSubmit = (e) => {
        e.preventDefault();
        const newSompotti = e.target.sompotti.value;
        setSompotti(newSompotti);
    }
    return (
        <>
            <h3>GrandFather</h3>
            <small>Sopotti : {sompotti}</small>
            <Sompotti.Provider value = {sompotti}>
                <div className='dadu'>
                    <Father />
                    <Aunty />
                </div>
            </Sompotti.Provider>
            <FormReuse formName = "Update Sompotti" data ={["sompotti"]} handleSubmit = {handleSubmit}/>
        </>
    );
}

export default GrandFather;