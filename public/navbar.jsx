 return (
        <div className="m-3 position-fixed">
            <div className="d-flex flex-column gap-3">
                <img src="./instraLogo.png" alt="insta-text" className="logo-text" />
                <div>
                    <i className="bi bi-house-door-fill"></i>Home
                </div>
                <div>
                    <i className="bi bi-search"></i>Search
                </div>
                <div href="#" class="active">
                    <span class="icon"><i
                        class="ri-function-line"></i></span>
                    Feed
                </div>
                <div>
                    <i className="bi bi-compass"></i>Explore
                </div>
                <div>
                    <i className="bi bi-person-video2"></i>Reels
                </div>
                <div>
                    <i className="bi bi-chat-dots"></i>Messages
                </div>
                <div>
                    <i className="bi bi-heart"></i>Notifications
                </div>

                <div>
                    <i className="bi bi-plus-square"></i>Create
                </div>

                <div href="#">
                    <span class="icon"><i class="ri-aspect-ratio-line"></i></span>
                    Movements
                </div>
                <div href="#">
                    <span class="icon"><i class="ri-save-2-fill"></i></span>
                    Saved
                </div>
                <div href="#">
                    <span class="icon"><i class="ri-memories-line"></i></span>
                    Archive
                </div>
                <div href="#">
                    <span class="icon"><i
                        class="ri-send-plane-fill"></i></span>
                    Direct
                </div>
                <div href="#">
                    <span class="icon"><i
                        class="ri-bar-chart-2-fill"></i></span>
                    Stats
                </div>
                <div href="#">
                    <span class="icon"><i
                        class="ri-settings-5-line"></i></span>
                    Settings
                </div>
                <div href="#">
                    <span class="icon"><i
                        class="ri-logout-box-r-line"></i></span>
                    Logout
                </div>
                <div onClick={() => { navigate("/profile") }}>
                    <i className="bi bi-person-circle"></i>Profile
                </div>
            </div>

            <div className="position-fixed bottom-0 d-flex flex-column gap-3 mb-3">
                <div>
                    <i className="bi bi-threads"></i>Threads
                </div>
                <div>
                    <i className="bi bi-list"></i>More
                </div>
            </div>
        </div>
    );