import React, { useState } from 'react';
import './Contador.css';

const Contador = () => {
    const [conteo, setConteo] = useState(0);

    const handleIncrementar = () => {
        setConteo(conteo + 1);
    };

    const handleDecrementar = () => {
        if (conteo > 0) {
            setConteo(conteo - 1);
        }
    };

    const handleReiniciar = () => {
        setConteo(0)
    }

    return (
        <div className="contador-container">
            <h2>Contador Simple</h2>
            <p className="conteo-display">
                {conteo}
            </p>

            <div className="botones-container">
                <button
                    className="decrementar-button"
                    onClick={handleDecrementar}
                    disabled={conteo === 0}
                >
                    - Decrementar
                </button>

                <button
                    className="incrementar-button"
                    onClick={handleIncrementar}
                >
                    + Incrementar
                </button>
                <button
                    className="reiniciar-button"
                    onClick={handleReiniciar}
                >
                    Reiniciar
                </button>
            </div>

            {conteo === 0 && (
                <p className="restriccion-text">
                    No puede ser menor a 0.
                </p>
            )}
        </div>
    );
};

export default Contador;