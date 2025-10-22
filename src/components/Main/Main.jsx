import {Route, Routes} from 'react-router'

import CardWrapper from "../CardWrapper/CardWrapper";
import About from "../AboutUs/About";


const Main = () => {
    return (
        <main>
            <Routes>
                <Route path='/' element={<CardWrapper />}/>
                <Route path='/aboutus' element={<About />}/>
            </Routes>
        </main>
    )
}
export default Main