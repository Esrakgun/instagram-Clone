import axios from "axios";
import { useEffect, useState } from "react";


function Suggestions() {

    const [profile, setProfile] = useState(null);
    const [suggestions, setSuggestions] = useState([]);
    console.log(suggestions);


    useEffect(() => {
        fetch("http://localhost:3001/profile")
            .then(data => data.json())
            .then(data => setProfile(data))
            .catch(err => console.log(err))


        fetch("http://localhost:3001/suggestions")
            .then(data => data.json())
            .then(data => setSuggestions(data))
            .catch(err => console.log(err))

    }, []);

    const HandleFollow = async (id, username) => {
        axios.post('http://localhost:3001/followers', { "id": id, "username ": username })
            .tehn(alert('Followed..'))
            .catch(err => console.log(err))
    };

    return (
        <div>
            <div className="suggestions w-75 m-4">
                {profile ?
                    <div className="d-flex align-items-center">
                        <img className="dp rounded-circle m-1" src={profile[0].profilePic} alt={profile[0].username} />
                        <h5>{profile[0].username}</h5>
                        <small className="ms-auto text-primary">Switch</small>
                    </div> :
                    <p>Loading</p>}

                <div className="d-flex mt-1">
                    <p>Suggested for you</p>
                    <b className="ms-auto">See All</b>
                </div>


                {suggestions.length > 0 ? (
                    <div>
                        {suggestions.map((suggestion) => (
                            <div key={suggestion.id} className="my-1">
                                <div className="d-flex align-items-center">
                                    <img src={suggestion.profilePic} alt="pro-pic" className="dp rounded-circle m-1" />
                                    <h5>{suggestion.username}</h5>
                                    <a
                                        className="text-primary ms-auto text-decoration-none"
                                        onClick={() => HandleFollow(suggestion.id ,suggestion.username)}>
                                        Follow
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                ) : (
                    <div>Loading Posts</div>
                )}

            </div>
        </div>
    )
}




export default Suggestions;









