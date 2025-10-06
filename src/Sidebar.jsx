import { useNavigate } from "react-router-dom";



function Sidebar() {

    const navigate = useNavigate();


    return (

        <div className="m-3 position-fixed">
            <div className="d-flex flex-column gap-3">
                <img src="./instraLogo.png" alt="insta-text" className="logo-text" />
                <div className="menu-item">
                    <i className="bi bi-house-door-fill"></i>Home
                </div>
                <div className="menu-item">
                    <i className="bi bi-search"></i>Search
                </div>
                <div className="menu-item">
                    <i className="bi bi-compass"></i>Explore
                </div>
                <div className="menu-item">
                    <i className="bi bi-person-video2"></i>Reels
                </div>
                <div className="menu-item">
                    <i className="bi bi-chat-dots"></i>Messages
                </div>
                <div className="menu-item">
                    <i className="bi bi-heart"></i>Notifications
                </div>
                <div className="menu-item">
                    <i className="bi bi-plus-square"></i>Create
                </div>
                <div className="menu-item" onClick={() => { navigate("/profile") }}>
                    <i className="bi bi-person-circle"></i>Profile
                </div>
            </div>

            <div className="position-fixed bottom-0 d-flex flex-column gap-3 mb-3">
                <div className="bottom-menu-item">
                    <i className="bi bi-threads"></i>Threads
                </div>
                <div className="bottom-menu-item">
                    <i className="bi bi-list"></i>More
                </div>
            </div>


        </div>
    );
}

export default Sidebar;
