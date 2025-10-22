import './item-card.scss'
import Template from './images/template.png'
import Star from './images/star-icon.svg'

const ItemCard = (props) => {
    const tags = props.tags || []
    return (
        <div className="card-item">
            <div className="card-item__image">
                <img src={Template} alt="" />
            </div>
            <div className="card-item__info">
                <div className="card-item__name">
                    {props.title}
                </div>
                <div className="card-item__tags">
                    {tags.map((tag, index) => (
                        <div className="tag" key={index}>
                            {tag}
                        </div>
                    ))}
                </div>
                <div className="card-item__footer">
                    <div className="price">
                        {props.price} ₽
                    </div>
                    <div className="rating">
                        <img src={Star} alt="" />
                        <div className="rating__count">
                            <div className="height">{props.rating}</div> 
                            <div className="count">{props.ratingCount} отзывов</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default ItemCard