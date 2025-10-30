import { Db, MongoClient } from "mongodb";


let client: MongoClient;
let db: Db;

export const connectToMongoDB = async(): Promise<void> => {
    try{
        const urlMongo = "mongodb+srv://acarazovera:WvGMPHaYL9nrXMks@clusterbatybato.cvm9vpg.mongodb.net/?appName=ClusterBatybato";
        client = new MongoClient(urlMongo);
        await client.connect();
        db = client.db("DBClaseInicial");
        console.log("Conectado a mongo Maní!");


    }catch(err){
        console.error("Error al conectar a Mongo");
        process.exit(1);
    }
};

export const getDB = () : Db => db;
