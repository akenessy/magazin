import {Link} from 'react-router'
import './header.scss'

const Header = ({ theme, setTheme }) => {

    function switchTheme() {
        setTheme(!theme)
    }
    return ( 
        <div className="header">
            <Link className="header__logo" to='/'>Сервиз</Link>
            <div className="header__navigation">
                <Link className='nav-link' to='/aboutus'>О нас</Link>
                <a href="#" className="nav-link">Контакты</a>
                <a href="#" className="nav-link">Партнеры</a>
                <a href="#" className="nav-link">FAQ</a>
                <a href="#" className="nav-link">Нашли ошибку?</a>
                <div className={theme ? 'switch-theme dark' : 'switch-theme light'} onClick={switchTheme}>
                    <div className="switch"></div>
                </div>
            </div>
        </div>
    )
}

export default Header