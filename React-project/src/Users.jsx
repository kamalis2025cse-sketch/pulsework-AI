
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import ProfileCard from './ProfileCard';

function Users() {
    let [users, setUsers] = useState([]);

    useEffect(() => {
        axios.get("https://dummyjson.com/users?limit=15")
            .then((data) => {
                let picss = data.data.users;
                setUsers(picss);
                console.log(picss);
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    return (
        <>
            <h1>Users</h1>

            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '20px',
                padding: '20px'
            }}>
                {
                    users.length > 0 ?
                        users.map((el) => (
                            <ProfileCard
                                key={el.id}
                                name={el.firstName + " " + el.lastName}
                                title={el.company.title}
                                handle={el.username}
                                status="Online"
                                contactText="Contact"
                                avatarUrl={`https://api.dicebear.com/9.x/avataaars/svg?seed=${el.username}`}
                                holo={0.8}
                                glare={0.5}
                                tiltStrength={12}
                                parallax={8}
                                radius={16}
                                enableTilt
                                intro
                                showUserInfo
                                enableMobileTilt={false}
                                theme="dark"
                                onContactClick={() => console.log(el.firstName + " contacted")}
                            />
                        ))
                        :
                        <h2>Loading users...</h2>
                }
            </div>
        </>
    );
}

export default Users;
