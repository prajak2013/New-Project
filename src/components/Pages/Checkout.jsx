import { useDispatch, useSelector } from "react-redux";

const CheckoutPage = () => {
    const user = useSelector((state) => state.auth.user);

    return (
        <>
            <h2>Hi {user?.email}</h2>
        </>
    );
};


export default CheckoutPage;