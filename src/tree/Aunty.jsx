import Cousin from './Cousin';

function Aunty() {
    return (
        <div style={{ display: "block" }}>
            <h3>Aunty</h3>
            <div>
                <Cousin name="Rohim" />
                <Cousin name="Korim" />
            </div>
        </div>
    );
}

export default Aunty;