import apiLibro from '../services/libroServices.js';
import Libro from '../models/libro.js';

document.addEventListener('DOMContentLoaded', async () => {
    listarLibros();
});

document.getElementById('btnListar').addEventListener('click',function(event){
    event.preventDefault();
    listarLibros();
});

document.getElementById('btnGuardar').addEventListener('click',function(event){
    event.preventDefault();
    guardarLibro();
});

document.getElementById('btnModificar').addEventListener('click',function(event){
    event.preventDefault();
    modificarLibro();
});

document.getElementById('btnEliminar').addEventListener('click',function(event){
    event.preventDefault();
    eliminarLibro();
});


async function listarLibros(){
    try {

        const libros = await apiLibro.listarLibros();
        const listaLibros = document.getElementById("listaLibros");
        listaLibros.innerHTML = '';

        libros.forEach((libro,index) => {
            let fila = listaLibros.insertRow(index);
            fila.insertCell(0).innerHTML = libro._id;
            fila.insertCell(1).innerHTML = libro.title;
            fila.insertCell(2).innerHTML = libro.isbn;
            fila.insertCell(3).innerHTML = libro.pageCount;

            const btnSeleccionar = document.createElement('button');
            btnSeleccionar.id = 'btnSeleccionar';
            btnSeleccionar.textContent ='Seleccionar';
            btnSeleccionar.onclick = () => cargarLibroSeleccionado(libro._id);
            fila.insertCell(4).appendChild(btnSeleccionar);
        });
        
      } catch (error) {
        console.error("Error: ", error);
      }
}

async function cargarLibroSeleccionado(id) {
   
    try{

        const libroEncontrado = await apiLibro.buscarLibroByID(id);         
        
        // Cargar los datos del objeto libro en el formulario.
        document.getElementById('Id').value = libroEncontrado._id;
        document.getElementById('txtTitle').value = libroEncontrado.title;
        document.getElementById('txtIsbn').value =libroEncontrado.isbn;
        document.getElementById('txtpageCount').value = libroEncontrado.pageCount;        

    }catch(error){
      console.error("Error: ", error);  
    }    
}

async function guardarLibro(){
    try {

        // 1. Capturar los valores del formulario.
        const title = document.getElementById('txtTitle').value;
        const isbn = document.getElementById('txtIsbn').value;
        const pageCount = document.getElementById('txtpageCount').value;
        
        // 2. Crear un objeto de tipo libro
        const nuevoLibro = new Libro(null,title,isbn,pageCount);

        const libroRespuesta = await apiLibro.guardarLibro(nuevoLibro);
        console.log(`DESPUES del API Agregar: ${libroRespuesta} `);
        window.alert(`El libro fue creado exitosamente con el id: ${libroRespuesta._id}`);
        
      } catch (error) {
        console.error("Error: ", error);
      }
}

async function modificarLibro() {
    
    try {

        // 1. Capturar los valores del formulario.
        const id = document.getElementById('Id').value;
        const title = document.getElementById('txtTitle').value;
        const isbn = document.getElementById('txtIsbn').value;
        const pageCount = document.getElementById('txtpageCount').value;

        // 2. Crear un objeto de tipo libro
        const libroModificado = new Libro(id,title,isbn,pageCount);    
        
        // 3. Se llama al API y se obtiene respuesta
        const libroRespuesta = await apiLibro.modificarLibro(libroModificado);
        console.log(`Modificar: ${libroRespuesta} `);
        window.alert(`El libro fue modificado exitosamente (nuevo titulo: ${libroRespuesta.title})`);

    } catch (error) {
       console.error("Error: ", error); 
    }
}

async function eliminarLibro() {
    
    try {

        // 1. Capturar los valores del formulario.
        const id = document.getElementById('Id').value;
        
        // 2. Se llama al API y se obtiene respuesta
        console.log(`Eliminar: ${id} `);
        await apiLibro.eliminarLibro(id);
        
        window.alert(`El libro fue eliminado exitosamente con el id: ${id}`);

    } catch (error) {
       console.error("Error: ", error); 
    }
}