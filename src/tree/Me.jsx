import { useContext } from "react";
import Spesial from "./Special";
import { Sompotti } from "./GrandFather";

function Me() {
    const sompotti = useContext(Sompotti)
    return (
        <div style={{display: "block"}}>
            <h3>ME</h3>
            <Spesial name="Amar nai gf" sompotti={sompotti}/>
        </div>
    );
}

export default Me;