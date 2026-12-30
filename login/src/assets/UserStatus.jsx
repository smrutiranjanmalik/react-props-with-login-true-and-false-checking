function UserStatus({isLogin}) {
    return(
        <>
        <h1>{isLogin ? "Well Come":"Plese LogIn"}</h1>
        </>
    )
}

export default UserStatus