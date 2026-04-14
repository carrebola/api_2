

// crea un array con datos de equipos de champions
const equipos = [
    { id: 1, nombre: "Real Madrid", pais: "España" },
    { id: 2, nombre: "Barcelona", pais: "España" },
    { id: 3, nombre: "Bayern Múnich", pais: "Alemania" },
    { id: 4, nombre: "PSG", pais: "Francia" }
];


export const getEquipos = (req,res)=>{
    res.json({
        mensaje: "ruta equipos",
        equipos : equipos
    })
}