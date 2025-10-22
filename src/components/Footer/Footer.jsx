import { Link } from 'react-router'

import DarkTelegram from './images/telegram-dark.svg'
import LightTelegram from './images/telegram-light.svg'
import DarkVK from './images/vk-dark.svg'
import LightVK from './images/vk-light.svg'
import DarkInstagram from './images/instagram-dark.svg'
import LightInstagram from './images/instagram-light.svg'
import DarkYoutube from './images/youtube-dark.svg'
import LightYoutube from './images/youtube-light.svg'
import LightClock from './images/clock-light.svg'
import DarkClock from './images/clock-dark.svg'
import LightMail from './images/mail-light.svg'
import DarkMail from './images/mail-dark.svg'
import LightLocation from './images/location-light.svg'
import DarkLocation from './images/location-dark.svg'
import LightTelephone from './images/telephone-light.svg'
import DarkTelephone from './images/telephone-dark.svg'
import LightAbout from './images/about-light.svg'
import DarkAbout from './images/about-dark.svg'
import LightContact from './images/contacts-light.svg'
import DarkContact from './images/contacts-dark.svg'
import LightPartners from './images/partners-light.svg'
import DarkPartners from './images/partners-dark.svg'
import LightFAQ from './images/faq-light.svg'
import DarkFAQ from './images/faq-dark.svg'
import LightError from './images/error-light.svg'
import DarkError from './images/error-dark.svg'
import './footer.scss'

const Footer = ({theme}) => {
    
    return (
        <div className="footer">
            <div className="footer__top">
                <div className="footer__left-side">
                    <Link className="header__logo" to='/'>Сервиз</Link>
                    <div className="description">
                        Сервиз — удобный поиск и сравнение услуг
                    </div>
                    {theme ? (
                        <div className="social-media">
                            <div className="social-container"><a href="#" className="social-link"><img src={DarkTelegram} alt="" /></a></div>
                            <div className="social-container"><a href="#" className="social-link"><img src={DarkVK} alt="" /></a></div>
                            <div className="social-container"><a href="#" className="social-link"><img src={DarkInstagram} alt="" /></a></div>
                            <div className="social-container"><a href="#" className="social-link"><img src={DarkYoutube} alt="" /></a></div>    
                        </div>
                    ) : (
                        <div className="social-media">
                            <div className="social-container"><a href="#" className="social-link"><img src={LightTelegram} alt="" /></a></div>
                            <div className="social-container"><a href="#" className="social-link"><img src={LightVK} alt="" /></a></div>
                            <div className="social-container"><a href="#" className="social-link"><img src={LightInstagram} alt="" /></a></div>
                            <div className="social-container"><a href="#" className="social-link"><img src={LightYoutube} alt="" /></a></div>   
                        </div>
                    )}
                </div>
                <div className="footer__right-side">
                    <div className="contacts">
                        {theme ? (
                            <ul>
                                <li><img src={DarkLocation} alt="" /><a href="#">Мы находимся: г. Москва, ул. Примерная, 12</a></li>
                                <li><img src={DarkTelephone} alt="" /><a href="#">Позвоните нам: +7 (999) 123-45-67</a></li>
                                <li><img src={DarkMail} alt="" /><a href="#">Напишите: hello@servis.ru</a></li>
                                <li><img src={DarkClock} alt="" /><a href="#">Работаем с Пн по Пт — 10:00–19:00</a></li>
                            </ul>
                        ) : (
                            <ul>
                                <li><img src={LightLocation} alt="" /><a href="#">Мы находимся: г. Москва, ул. Примерная, 12</a></li>
                                <li><img src={LightTelephone} alt="" /><a href="#">Позвоните нам: +7 (999) 123-45-67</a></li>
                                <li><img src={LightMail} alt="" /><a href="#">Напишите: hello@servis.ru</a></li>
                                <li><img src={LightClock} alt="" /><a href="#">Работаем с Пн по Пт — 10:00–19:00</a></li>
                            </ul>
                        )}
                    </div>
                        {theme ? (
                            <div className="navigation">
                                <a href="#" className="nav-link"><img src={DarkAbout} alt="" /><span>О нас</span></a>
                                <a href="#" className="nav-link"><img src={DarkContact} alt="" /><span>Контакты</span></a>
                                <a href="#" className="nav-link"><img src={DarkPartners} alt="" /><span>Партнеры</span></a>
                                <a href="#" className="nav-link"><img src={DarkFAQ} alt="" /><span>FAQ</span></a>
                                <a href="#" className="nav-link"><img src={DarkError} alt="" /><span>Нашли ошибку?</span></a>
                            </div>
                        ) : (
                              <div className="navigation">
                                <a href="#" className="nav-link"><img src={LightAbout} alt="" /><span>О нас</span></a>
                                <a href="#" className="nav-link"><img src={LightContact} alt="" /><span>Контакты</span></a>
                                <a href="#" className="nav-link"><img src={LightPartners} alt="" /><span>Партнеры</span></a>
                                <a href="#" className="nav-link"><img src={LightFAQ} alt="" /><span>FAQ</span></a>
                                <a href="#" className="nav-link"><img src={LightError} alt="" /><span>Нашли ошибку?</span></a>
                            </div>
                        )}
                </div>
            </div>
            <div className="footer__bottom">
                <div className="copyright">© 2025 Сервиз — Все права защищены</div>
                <div className="privacy">
                    <div className="privacy__link">Политика конфиденциальности</div>
                    <div className="privacy__link">Пользовательское соглашение</div>
                </div>
            </div>
        </div>
    )
}
export default Footer