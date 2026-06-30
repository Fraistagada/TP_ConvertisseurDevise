import { useState } from 'react'
import './App.css'

const taux = {
  EUR: 1,
  USD: 1.09,
  GBP: 0.85,
  JPY: 170.5,
  XCO: 42,
}

function App() {
  const [montant, setMontant] = useState('')
  const [devise1, setDevise1] = useState('EUR')
  const [devise2, setDevise2] = useState('USD')
  const [resultat, setResultat] = useState(null)

  function convertir() {
    const valeur = parseFloat(montant)
    if (isNaN(valeur)) {
      setResultat('Veuillez entrer un montant valide')
      return
    }
    const enEuros = valeur / taux[devise1]
    const converti = enEuros * taux[devise2]
    setResultat(`${valeur} ${devise1} = ${converti.toFixed(2)} ${devise2}`)
  }

  return (
    <div className="convertisseur">
      <h1>Convertisseur de Devises</h1>

      <input
        type="number"
        value={montant}
        onChange={(e) => setMontant(e.target.value)}
        placeholder="Montant"
      />

      <select value={devise1} onChange={(e) => setDevise1(e.target.value)}>
        {Object.keys(taux).map((devise) => (
          <option key={devise} value={devise}>{devise}</option>
        ))}
      </select>

      <span>vers</span>

      <select value={devise2} onChange={(e) => setDevise2(e.target.value)}>
        {Object.keys(taux).map((devise) => (
          <option key={devise} value={devise}>{devise}</option>
        ))}
      </select>

      <button onClick={convertir}>Convertir</button>

      {resultat && <p className="resultat">{resultat}</p>}

      <p className="vercss">Taux de change fixes, à titre indicatif.</p>

      <p className="verifcalcds" style={{ display: 'none' }}>verifcalcds</p>
    </div>
  )
}

export default App
