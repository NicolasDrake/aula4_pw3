import Item from "./Item"

function Lista(){
    return(
        <>
            <h2>Pokemons</h2>
    <ul>         
  <Item
    nome = "Pikachu"
    peso = "6kg"
    altura = "40cm"
    tipagem = "elétrico"
        />
   </ul>
   
   <ul>
  <Item
    nome = "Charizard"
    peso = "90kg"
    altura = "170cm"
    tipagem = "fogo/voador"
  />
 </ul>

  <ul>
  <Item
    nome = "Blastoise"
    peso = "85kg"
    altura = "160cm"
    tipagem = "Àgua"
  />
   </ul>
  
  <ul>
  <Item
    nome = "venusaur"
    peso = "100kg"
    altura = "200cm"
    tipagem = "grama/venenoso"
  />
</ul>

<ul>
  <Item
    nome = "Gengar"
    peso = "40kg"
    altura = "150cm"
    tipagem = "fantasma/venenoso"
/>
  </ul>

  <ul>
  <Item
    nome = "Dragonite"
    peso = "210kg"
    altura = "220cm"
    tipagem = "dragão/voador"
  />
 </ul>

 <ul>
  <Item
    nome = "Mewtwo"
    peso = "122kg"
    altura = "200cm"
    tipagem = "píquico"
  />
  </ul>

<ul>
  <Item
    nome = "Eevee"
    peso = "6kg"
    altura = "30cm"
    tipagem = "Normal"
  />
  </ul>

<ul>
    <Item
    nome = "Lucario"
    peso = "54kg"
    altura = "120cm"
    tipagem = "lutador/aço"
/>
  </ul>
  
<ul>
    <Item
    nome = "Greninja"
    peso = "40kg"
    altura = "150cm"
    tipagem = "água/noturno"
/>
    </ul>
        </>
    )
}

export default Lista
