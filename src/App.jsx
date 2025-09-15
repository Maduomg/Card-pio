import {useState} from 'react'
import Menu from './Components/Menu'
import Categorias from './Components/Categorias'
import menuDados from './data/dados'

// Obtém todas as categorias únicas do menu, adicionando "todos no inicio"
const todasCategorias=["todos",...new Set(menuDados.map((item)=>item.categoria))];

function App() {

 //  HOOK - useState - manipula o estado 
 const [menuitems, setMenuItems]=useState(menuDados);
 const [categorias]= useState(todasCategorias);
    
 // CRIANDO A FUNÇÃO FILTRAR ITEMS
const filtroItems = (categoria)=>{
    if(categoria === "todos"){
        setMenuItems(menuDados); //mostra todos os items
    }else{
        const novoItem = menuDados.filter((item)=>item.categoria === categoria);
        setMenuItems(novoItem);// mostra os items filtrados
    }
}
 
return(
    <>
    
    <main>
        <section>
            <header>
                <h2>Cardápio City</h2>
                <div></div>
            </header>
            <Categorias categorias ={categorias} filtroItems={filtroItems}/>
            <Menu items={menuitems}/>
        </section>
    </main>
    <footer>&copy; 2025 - todos os direitos reservados</footer>
    </>
    )
}

export default App
