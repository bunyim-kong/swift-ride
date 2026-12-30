import Navbar from '../../components/Navber'
import Footer from '../../components/Footer'

export default function Userlayout({ children }) {
    return (
        <>
        <Navbar />
        <main className='mt-30 mb-7'>{children}</main>
        <Footer />
        </>
    )
}