import { Link } from "react-router-dom";

function Navbar(){
    return(
        <>
     
    <div className="container-fluid bg-white position-relative">
        <nav className="navbar navbar-expand-lg bg-white navbar-light py-3 py-lg-0">
            <Link to="index" className="navbar-brand text-secondary">
                <h1 className="display-4 text-uppercase">DOT.NET</h1>
            </Link>
            <button type="button" className="navbar-toggler" data-toggle="collapse" data-target="#navbarCollapse">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarCollapse">
                <div className="navbar-nav ml-auto py-0 pr-3 border-right">
                    <Link to="index" className="nav-item nav-link active">Home</Link>
                    <Link to="about" className="nav-item nav-link">About</Link>
                    <Link to="service" className="nav-item nav-link">Services</Link>
                    <Link to="price" className="nav-item nav-link">Prices</Link>
                    <Link to="project" className="nav-item nav-link">Projects</Link>
                    <div className="nav-item dropdown">
                        <Link to="#" className="nav-link dropdown-toggle" data-toggle="dropdown">Pages</Link>
                        <div className="dropdown-menu rounded-0 m-0">
                            <Link to="team" className="dropdown-item">Meat The Team</Link>
                            <Link to="testimonial" className="dropdown-item">Testimonial</Link>
                        </div>
                    </div>
                    <Link to="contact" className="nav-item nav-link">Contact</Link>
                </div>
                <div className="d-none d-lg-flex align-items-center pl-4">
                    <i className="fa fa-2x fa-mobile-alt text-primary mr-3"></i>
                    <div>
                        <h6 className="text-body text-uppercase mb-1"><small>Call Anytime</small></h6>
                        <h6 className="m-0">+012 345 6789</h6>
                    </div>
                </div>
            </div>
        </nav>
    </div>
   
        </>
    )
}

export default Navbar;