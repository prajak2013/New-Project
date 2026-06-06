import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom"
import { userActions } from "../../slice/userSlice";
import { useEffect } from "react";
import Navbar from "../layout/Navbar";
import { categories } from "../../referenceData/categories";
import Container from "../layout/Container";

const LandingPage = () => {
    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();

    console.log(user);
    const navigate = useNavigate();
    //      useEffect(() => {
    //     if (user) {
    //     //   navigate("/landingPage");
    //       navigate("/product")
    //     }
    //   }, [user, navigate]);

    const navigateHandler = () => {
        navigate("/product")
    }


    return (
        <>
            <Container>
                <div className="grid grid-cols-2 gap-6">
                    {categories.map(category => <div key={category.id}>
                        <img
                            src={category.image}
                            alt={category.name}
                            // width={150}
                            className="w-32 h-32 object-cover rounded-md"
                        />
                        <h2 className="text-lg font-semibold text-center mt-0">
                            <Link key={category.id} to={`/category/${category.id}`}>{category.name}</Link>

                        </h2>
                    </div>)}
                </div>

            </Container>
        </>
    );
};


export default LandingPage;