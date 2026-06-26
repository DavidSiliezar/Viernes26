//JSON que contiene a los docentes
let docentesSoftware = [
{
nombre : "Emerson",
apellidos : "Gonzalez",
grado : "1ro Grupo 1",
edad : 25,
modulos : ["C#" , "Emprendedurismo"]
}
,
{
nombre : "William",
apellidos : "Andrade",
grado : "1ro Grupo 2",
edad : 30,
modulos : ["SQL SERVER" , "HTML"]
}
,
{
nombre : "Ricardo",
apellidos : "De Paz",
grado : "2do Grupo 1",
edad : 29,
modulos : ["Redes" , "FrontEnd"]
}
,
{
nombre : "Josué",
apellidos : "Guinea",
grado : "2do Grupo 2",
edad : 36,
modulos : ["Java" , "Oracle"]
}
,
{
nombre : "Bryan",
apellidos : "Miranda",
grado : "3ro Grupo 1",
edad : 25,
modulos : ["APIs" , "MongoDB"]
}
,
{
nombre : "Wilfredo",
apellidos : "Granados",
grado : "3ro Grupo 2",
edad : 36,
modulos : ["React" , "Moviles"]
}
]

console.log(docentesSoftware);


//LLAMAMOS AL TBODY POR ID PARA IMPRIMIR LOS DATOS DE LOS DOCENTES
const tablaProfesores = document.getElementById("tablaProfesores");


//Referencia a los campos del formulario
const txtNombre = document.getElementById("txtNombre");
const txtApellidos = document.getElementById("txtApellidos");
const txtGrado = document.getElementById("txtGrado");
const txtEdad = document.getElementById("txtEdad");
const txtModulo1 = document.getElementById("txtModulo1");
const txtModulo2 = document.getElementById("txtModulo2");

const btnAgregar = document.getElementById("btnAgregar");

function agregarDocente() {
    const nuevoDocente = {
        nombre: txtNombre.value,
        apellidos: txtApellidos.value,
        grado: txtGrado.value,
        edad: parseInt(txtEdad.value),
        modulos: [txtModulo1.value, txtModulo2.value]
    };
    //Agregamos el nuevo docente al arreglo
    docentesSoftware.push(nuevoDocente);

    //Limpiamos los campos del formulario
    txtNombre.value = "";
    txtApellidos.value = "";
    txtGrado.value = "";
    txtEdad.value = "";
    txtModulo1.value = "";
    txtModulo2.value = "";

    //Recargamos la tabla con los nuevos datos
    mostrarDocentes();
}

//Llamamos a la funcion
mostrarDocentes();

//Llamamos a la funcion agregarDocente cuando se hace click en el boton
btnAgregar.addEventListener("click", agregarDocente);


//Funcion para mostrar a los docentes en la tabla
function mostrarDocentes() {
    tablaProfesores.innerHTML = "";


    docentesSoftware.forEach((profesor) => {
        tablaProfesores.innerHTML += `
        
        
        
           <tr>
             <td>${profesor.nombre}</td>
             <td>${profesor.apellidos}</td>
             <td>${profesor.grado}</td>
             <td>${profesor.edad}</td>
             <td>${profesor.modulos[0]}</td>
              <td>${profesor.modulos[1]}</td>
          </tr>
        
        
        `;
    }
);  
}
mostrarDocentes();