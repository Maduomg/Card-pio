import MenuItem from './MenuItem'

// DESTRUCT - acessa as propriedades de outro componentes ou local
const Menu = ({items}) => {
  return (
    <div>
        {/* criando uma função que vai percorrer item ´pr item pelo id
        {...} - operador spread - pega os dados já existentes e junta com o novo
        */}
        {items.map((item)=>(
            <MeuITem key={item.id} {...item}/>
        ))}
    </div>
  )
}

export default Menu