"use client"
import {SetStateAction, useState} from 'react';

export default function YieldPredictor(){
    const [temperature,setTemperature] = useState('');
    const [rainfall,setRainfall] = useState('');
    const [sunshine,setSunshine] = useState('');
    const [predictedYield,setPredictedYield] = useState(null);
    
    const handleSubmit = async (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        const response = await fetch('http://localhost:8000/api/predict-yield',{
            method:'POST',
            headers:{'Content-Type': 'application/json'},
            body: JSON.stringify({temperature, rainfall, sunshine}),
        });
        const data = await response.json();
        if(data.predicted_yield_kg){
            setPredictedYield(data.predicted_yield_kg)
        } 
    };
    return(
        <div style = {{padding: 40}}>
        <h1> farming AI Prediction </h1>
        <form onSubmit={handleSubmit}>
            <input type="number" placeholder= "Temperature (C)" value = {temperature} onChange={(e) => setTemperature(e.target.value)}/>
            <input type="number" placeholder= "Rainfall (mm)" value = {rainfall} onChange={(e) => setRainfall(e.target.value)}/>
            <input type="number" placeholder= "Sunshine (hours)" value = {sunshine} onChange={(e) => setSunshine(e.target.value)}/>
            <button type="submit">Predict Yield</button>
           </form>
            {predictedYield && <h2>Prediction: {predictedYield} </h2>} 
            </div>
          );
        }