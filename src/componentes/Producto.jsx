import {useQuery} from 'react-query'
import axios from 'axios'

 function  getProductos(){
    console.log("estoy dentro de getProductos");
   return  axios.get('http://localhost:8080/sql?sql=SELECT * FROM public.productos order by nombre asc;')
}
export function Producto() {
   
   const {data: response, status} = useQuery(['productos'],  getProductos);
    if(status == 'loading'){
        return <div> Cargando ...</div>
    }
    console.log('el estatus es el siguiente:', status);
    console.log(response.data.rows);
    return (
        <table className="table">
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Nombre</th>
                    <th>Precio</th>
                </tr>
            </thead>
            <tbody>
                {
                    
                    response.data.rows.map(producto => 
                        <tr key={producto.id}>
                            <td>{producto.id}</td>  
                            <td>{producto.nombre}</td>
                            <td>{producto.precio}</td>
                        </tr>
                    )
                }
            </tbody>
        </table>
      
    );
}