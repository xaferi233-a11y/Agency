function Contact(){
    return(
        <>
        

    <div className="page-header container-fluid bg-primary d-flex flex-column align-items-center justify-content-center">
        <h1 className="display-3 text-uppercase mb-3">Contact</h1>
        <div className="d-inline-flex text-white">
            <h6 className="text-uppercase m-0"><a className="text-white" href="">Home</a></h6>
            <h6 className="m-0 px-3">/</h6>
            <h6 className="text-uppercase m-0">Contact</h6>
        </div>
    </div>
   


    <div className="container-fluid py-5 px-0">
        <h1 className="display-4 text-uppercase text-center mt-5 mb-5">Contact Us</h1>
        <div className="row mx-0">
            <div className="col-12 px-0" style={{height: "500px"}}>
                
            </div>
        </div>
        <div className="row mx-0 justify-content-center" style={{marginTop: "20px"}}>
            <div className="col-lg-6 col-md-8 col-sm-10 px-0">
                <div className="contact-form bg-white rounded p-5">
                    <div id="success"></div>
                    <form name="sentMessage" id="contactForm" noValidate="noValidate">
                        <div className="form-row">
                            <div className="col-md-6">
                                <div className="control-group">
                                    <input type="text" className="form-control bg-light border-0 p-4" id="name" placeholder="Your Name" required="required" data-validation-required-message="Please enter your name" />
                                    <p className="help-block text-danger"></p>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="control-group">
                                    <input type="email" className="form-control bg-light border-0 p-4" id="email" placeholder="Your Email" required="required" data-validation-required-message="Please enter your email" />
                                    <p className="help-block text-danger"></p>
                                </div>
                            </div>
                        </div>
                        <div className="control-group">
                            <input type="text" className="form-control bg-light border-0 p-4" id="subject" placeholder="Subject" required="required" data-validation-required-message="Please enter a subject" />
                            <p className="help-block text-danger"></p>
                        </div>
                        <div className="control-group">
                            <textarea className="form-control bg-light border-0 py-3 px-4" rows="5" id="message" placeholder="Message" required="required" data-validation-required-message="Please enter your message"></textarea>
                            <p className="help-block text-danger"></p>
                        </div>
                        <div className="text-center">
                            <button className="btn btn-primary text-uppercase py-3 px-5" type="submit" id="sendMessageButton">Send Message</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  


        </>
    )
}

export default Contact;