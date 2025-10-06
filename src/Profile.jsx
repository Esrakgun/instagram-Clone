import axios from "axios";
import { useEffect, useState } from "react";
//----------------------------------------------------------------------//

function Profile() {
    const [profile, setProfile] = useState(null);
    const [followers, setFollowers] = useState([]);
    const [unfollowed, setUnfollowed] = useState(0);

    useEffect(() => {
        axios.get("http://localhost:3001/profile/200")
            .then((res) => {
                setProfile(res.data);
                console.log(res.data);
            }).catch(err => console.log(err));

        axios.get("http://localhost:3001/followers")
            .then((res) => {
                setFollowers(res.data);
                console.log(res.data);
            }).catch(err => console.log(err));

    }, [unfollowed]);


    function HandleOnchange(e) {
        setProfile((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }

    const HandleUpdate = async () => {
        axios
            .put("http://localhost:3001/profile/200", profile)
            .then(console.log("Updated"))
            .catch((err) => console.log(err));
    };

    const HandleUnFollow = async (id) => {
        axios.delete(`http://localhost:3001/followers/${id}`)
            .then(alert("Unfollowed"))
            .then(setUnfollowed(!unfollowed))
            .catch(err => console.log(err))
    }


    return (
        <div className="m-5">
            {profile ? (
                <div>
                    <img
                        src={profile.profilePic}
                        alt="p-pic"
                        className="profile rounded-circle"
                    />
                    <h5>{profile.username}</h5>

                    <input
                        type="text"
                        value={profile.username}
                        name="username"
                        className="form-control my-4"
                        onChange={HandleOnchange}
                    />

                    <input
                        type="text"
                        value={profile.profilePic}
                        name="profilePic"
                        className="form-control"
                        onChange={HandleOnchange}
                    />

                    <button className="btn btn-primary my-4"
                        onClick={HandleUpdate}>
                        Update </button>
                </div>
            ) : (
                <div>Loading Profile...</div>
            )}

            {followers.length > 0 ? (
                followers.map(follower => (
                    <div key={follower.id} className="d-flex align-items-center mb-2">
                        <img
                            src={follower.profilePic ? follower.profilePic : "./public/img/p9.jpg"}
                            alt={follower.username || "unknown"}
                            className="rounded-circle me-2"
                            width="40"
                            height="40"
                        />
                        <span>{follower.username || "unknown"}</span>
                        <button
                            className="btn btn-secondary ms-auto"
                            onClick={() => HandleUnFollow(follower.id)}
                        >
                            UnFollow
                        </button>
                    </div>
                ))
            ) : (
                <p>No followers yet</p>
            )}



        </div>
    );
}



export default Profile;
