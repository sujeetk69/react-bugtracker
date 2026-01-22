import React, { useContext } from 'react';
import UserInfoContext from "../context/UserInfoContext";
import users from "../data/Users";

const User = () => {
    const { userInfo, setUserInfo } = useContext(UserInfoContext);

    const handleUserInfoChange = (e) => {
        const newUser = users.find((user) => user.username === e.target.value);
        setUserInfo(newUser);
    }
    return (
        <div className={`right-section`}>
            <span className={`user-icon`}></span>
            <select value={userInfo.username} onChange={handleUserInfoChange}>
                {
                    users.map((user) => (
                        <option key={user.username} value={user.username}>{user.username}</option>
                    ))
                }
            </select>

            <span className="user-name">
                {`${userInfo.firstName} ${userInfo.lastName}`}
            </span>
        </div>
    );
};

export default User;