import { useState } from "react";
import UserInfoContext from "./UserInfoContext";
import users from "../data/Users";

function UserInfoProvider({ children }) {
    const defaultUser = users[0];

    const [ userInfo, setUserInfo ] = useState(defaultUser);

    return (
        <UserInfoContext.Provider value={{ userInfo, setUserInfo }}>
            {children}
        </UserInfoContext.Provider>
    );
}

export default UserInfoProvider;