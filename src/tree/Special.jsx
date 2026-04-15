function Spesial({name, sompotti}) {
    return (
        <div style={{display: "block"}}>
            <h4>{name}</h4>
            {sompotti && <small>{sompotti}</small>}
        </div>
    );
}

export default Spesial;