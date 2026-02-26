function MiLista(props){
    return(
        <>
            <h4>Mi lista de {props.titulo}</h4>
            <ul>
                <li>{props.nombre1}</li>
                <li>{props.nombre2}</li>
                <li>{props.nombre3}</li>
                <li>{props.nombre4}</li>
            </ul>
        </>
    );
}
export default MiLista;