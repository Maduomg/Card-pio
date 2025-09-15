

const Categorias = ({categorias,filtroItems}) => {
  return (
   <nav>
    {/* Cria um novo array com todas as categorias e passa categoria por
    categoria usando um index como referencia(uma forma de numerar o array)*/}
    {categorias.map((categoria,index)=>{
      <button key={index} onClick={()=>filtroItems(categoria)}>
        {categoria}
      </button>
    })}
   </nav>
  )
}

export default Categorias