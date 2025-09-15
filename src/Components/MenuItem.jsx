
const MenuItem = ({titulo,preco,img,descricao}) => {
  return (
    <article>
      <img src={img} alt={titulo}/>
      <div>
        <header>
          <h4>{titulo}</h4>
          {/* pega o preco e forma para trazer 2 casa decimais */}
          <p>R$ {preco.toFixed(2)}</p>
        </header>
      </div>
    </article>
  )
}

export default MenuItem