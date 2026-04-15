import Brother from './Brother';
import Me from './Me';

function Father() {
    return (
        <div style={{ display: "block" }}>
            <h3>Father</h3>
            <div>
                <Me />
                <Brother />
            </div>
        </div>
    );
}

export default Father;