import { Router } from "express";
import { getDB } from "./BaseDatos";


const router = Router();
const coleccion = () => getDB().collection("Clase1");

router.get("/", async (req, res) =>{
    try{
        const albums = await coleccion().find().toArray();
        res.json(albums)
    }
    catch(err){
        res.status(404).json({error: "No hay maní"})
    }
});

export default router;