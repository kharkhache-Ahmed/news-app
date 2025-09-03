const Navbar = ({setCategory}) => {
    return (
        <nav className="navbar navbar-expand-lg fixed-top shadow-sm" 
            style={{
            backdropFilter: "blur(12px)",
            background: "rgba(15, 15, 15, 0.7)"
            }}>
            <div className="container-fluid">
                {/* Brand */}
                <a className="navbar-brand fw-bold text-light" href="#">
                <span className="badge bg-light text-dark fs-4 px-3 py-2">NewsDAY</span>
                </a>

                {/* Toggler for mobile */}
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" 
                        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
                </button>

                {/* Links */}
                <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <div className="nav-link text-light" onClick={()=>setCategory("general")} >General</div>
                    </li>
                    <li className="nav-item">
                        <div className="nav-link text-light" onClick={()=>setCategory("technology")} >Technology</div>
                    </li>
                    <li className="nav-item">
                        <div className="nav-link text-light" onClick={()=>setCategory("business")} >Business</div>
                    </li>
                    <li className="nav-item">
                        <div className="nav-link text-light" onClick={()=>setCategory("health")} >Health</div>
                    </li>
                    <li className="nav-item">
                        <div className="nav-link text-light" onClick={()=>setCategory("sports")} >Sports</div>
                    </li>
                </ul>
                </div>
            </div>
        </nav>

    );
}

export default Navbar;
