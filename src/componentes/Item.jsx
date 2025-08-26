import PropType from "prop-types"

function Item({nome, peso, altura, tipagem}){
    return(
        <>
            <li>{nome}</li>
            <li>{peso}</li>
            <li>{altura}</li>
            <li>{tipagem}</li>
        </>
    )
}

Item.propTypes = {
    marca: PropType.string,
    lançamento: PropType.number,
}

export default Item
