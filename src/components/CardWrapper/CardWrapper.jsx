import ItemCard from "../ItemCard/ItemCard"
import './card-wrapper.scss'

const CardWrapper = () => {
    return (
        <div className="card-wrapper">
            <ItemCard title="Тарелка Luminarc LT-25W [обеденная, стекло, Ø 25 см, белая]" price ="120" rating="4.57" ratingCount="351" tags={['Новинка', 'Хит продаж']}/>
        </div>
    )
}
export default CardWrapper