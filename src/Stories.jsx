import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Stories() {
  const [stories, setStories] = useState([]);
  console.log(stories);


  const navigate = useNavigate();
  let tot = 0 ;

  useEffect(() => {
    fetch("http://localhost:3001/story")
      .then((data) => data.json())
      .then((data) => setStories(data))
      .catch((err) => console.log(err));
  }, []);
  

  return (
    <div className="story">
      <div className="d-none">
        {tot = stories.length}
      </div>
      {stories.length > 0 ? (
        stories.map((story) => (
          <div key={story.id} className="story-item" onClick={()=>{navigate(`/story/${story.id}/${tot}`)}}>
            <div className="gradient-border">
              <img
                src={story.user.profilePic}
                alt="st-pic"
                className="story1"
              />
            </div>
            <p>{story.user.username}</p>
          </div>
        ))
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default Stories;
