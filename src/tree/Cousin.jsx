import { useContext } from "react";
import Spesial from "./Special";
import { Sompotti } from "./GrandFather";

function Cousin({name}) {
    const sompottiValue = useContext(Sompotti);
    const sompotti = name === "Rohim" ? sompottiValue : "";
    
    return (
        <div style={{display: "block"}}>
            <h3>{name}</h3>
            <Spesial name={`${name} er gf`} sompotti = {sompotti }/>

        </div>
    );
}

export default Cousin;