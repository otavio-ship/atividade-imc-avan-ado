import { useState } from "react";

function IMCCalculator() {
    const [peso, setPeso] = useState("");
    const [altura, setAltura] = useState("");
    const [imc, setImc] = useState(null);
    const [erro, setErro] = useState("");

    const calcularIMC = () => {
        const pesoNum = parseFloat(peso);
        const alturaNum = parseFloat(altura);

        // Validação completa
        if (
            !pesoNum ||
            !alturaNum ||
            pesoNum <= 0 ||
            alturaNum <= 0
        ) {
            setErro("Digite valores válidos maiores que zero.");
            setImc(null);
            return;
        }

        const resultado = pesoNum / (alturaNum * alturaNum);
        setImc(resultado.toFixed(2));
        setErro("");
    };

    return (
        <div className="card">
            <input
                type="number"
                min="0"
                step="0.1"
                placeholder="Digite seu peso (kg)"
                value={peso}
                onChange={(e) => setPeso(e.target.value)}
            />

            <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Digite sua altura (m)"
                value={altura}
                onChange={(e) => setAltura(e.target.value)}
            />

            <button onClick={calcularIMC}>Calcular IMC</button>

            {erro && <p className="erro">{erro}</p>}

            {imc !== null && (
                <div className="resultado">
                    <h2>Seu IMC é: {imc}</h2>
                </div>
            )}
        </div>
    );
}

export default IMCCalculator;