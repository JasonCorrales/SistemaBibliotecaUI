const URL_API = "https://apibiblioteca-4e5f.onrender.com/libros";

//Método GET 
export async function listarLibros(){
    try {

        const options = {
            method: 'GET',
            headers:{
                'Content-Type':'application/json'
                }
        };

        const response = await fetch(URL_API,options);
        const libros = await response.json(); 
        
        return libros;
        
      } catch (error) {
        console.error("Error: ", error);
        return [];
      }
}

// Método GET By ID
export async function buscarLibroByID(id) {
   
    try{

        const options = {
            method: 'GET',
            headers:{
                'Content-Type':'application/json'
                }
        };

        const response = await fetch(`${URL_API}/${id}`,options);
        const libroEncontrado = await response.json();          
        
        return libroEncontrado;

    }catch(error){
      console.error("Error: ", error);  
      return null;
    }
    
}

// Método POST
export async function guardarLibro(libro){

    try {
        const options = {
            method: 'POST',
            headers:{
                'Content-Type':'application/json'
                },
            body:JSON.stringify(libro)    
        };

        const response = await fetch(URL_API,options);
        const libroRespuesta = await response.json(); 

        return libroRespuesta;
        
      } catch (error) {
        console.error("Error: ", error);
        return null;
      }
}

// Método PUT
export async function modificarLibro(libro) {
    
    try {

        const options = {
            method: 'PUT',
            headers:{
                'Content-Type':'application/json'
                },
            body:JSON.stringify(libro)    
        };

        const response = await fetch(`${URL_API}/${libro._id}`,options);
        const libroRespuesta = await response.json(); 
        
        return libroRespuesta;

    } catch (error) {
       console.error("Error: ", error); 
       return null;
    }
}

// Método DELETE
export async function eliminarLibro(id) {
    
    try {

        const options = {
            method: 'DELETE',
            headers:{
                'Content-Type':'application/json'
                }  
        };

        const response = await fetch(`${URL_API}/${id}`,options);        
        return 'OK';

    } catch (error) {
       console.error("Error: ", error); 
       return null;
    }
}

export default {
    listarLibros,
    buscarLibroByID,
    guardarLibro,
    modificarLibro,
    eliminarLibro
}