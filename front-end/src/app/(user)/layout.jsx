import Navbar from '../../components/Navber'
import Footer from '../../components/Footer'

export default function Userlayout({ children }) {
    return (
        <>
        <div className="min-h-screen bg-[#f5f6ec]">
            <Navbar />
            <main className='mt-30'>{children}</main>
            <Footer />
        </div>

        </>
    )
}