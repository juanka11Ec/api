import express from 'express'; // en packge.jason se cambio el type por module
import fs from 'fs';//para leer archivos
import bodyParser from 'body-parser';//para leer el body de la peticion

const app = express();

app.use(bodyParser.json()); // para poder leer el body de la peticion

// leer los datos del archivo db
const readData = () =>{
    try {
        const data = fs.readFileSync("./db.json");
        return JSON.parse(data);
    } catch (error) {
        console.log(error);
    }
};

const writeData = (data) =>{
    try {
        fs.writeFileSync("./db.json", JSON.stringify(data));
    } catch (error) {
        console.log(error);
    }
};

// obtener los libros que esta en la base de datos
app.get('/books', (req, res) => {
    const data = readData();
    res.json(data.books);
});

app.get('/books/:id', (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const book = data.books.find((book) => book.id === id);
    res.json(book);
});

//agregar un nuevo libro a la base de datos
app.post('/books', (req, res) => {
    const data = readData();
    const body = req.body;
    const newBook = {
        id: data.books.length + 1,
        ...body,
    };
    data.books.push(newBook);
    writeData(data); 
    res.json(newBook);
});

// actualizar un libro 
app.put('/books/:id', (req, res) => {
    const data = readData();
    const body = req.body;
    const id = parseInt(req.params.id);
    const bookIndex = data.books.findIndex((book) => book.id === id);
    data.books[bookIndex] = {
        ...data.books[bookIndex],// obtener los datos del libro
        ...body,// actualizarlos datos del libro

    };
    writeData(data);
    res.json({ message: "Libro actualizado correctamente" });
});    

app.delete('/books/:id', (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const bookIndex = data.books.findIndex((book) => book.id === id);
    data.books.splice(bookIndex, 1); //borrar pasandole el index del libro y la cantidad de elementos a borrar
    writeData(data);
    res.json({ message: "Libro eliminado correctamente" });
});    




app.get('/', (req, res) => {
    res.send('Hola mundo esta es mi primera API')
});

app.listen(3000, () =>  {
    console.log("servidor escucha en el puerto 3000")
});