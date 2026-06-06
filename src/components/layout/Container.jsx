import Navbar from "./Navbar";

const Container = ({ children }) => {
    return (
        <>
            <div className="login-container">
                <Navbar />
                <div className="flex items-center justify-center min-h-screen">
                    {children}
                </div>
            </div>
        </>
    )
}
export default Container;