

function sendMail(e) {
    e.preventDefault(); 
    
    var params = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value,  
    };

    // ServiceID and TemplateID look correct based on your setup
    const serviceID = "service_czttmcx";
    const templateID = "template_jnf99im";

    emailjs
    .send(serviceID, templateID, params)
    .then((res) => {
        // Clear the form fields by referencing the form element from the event target
        e.target.reset(); 
        
        console.log("SUCCESS!", res);
        alert("Your message sent Successfully! Status: " + res.status);
    })
    .catch((err) => {
        console.error("FAILED...", err);
        alert("Oops! Message failed to send.");
    });
}


document.getElementById('downloadButton').addEventListener('click', function(event) {
    // This function runs when the button is clicked, but the actual download 
    // is handled by the browser using the 'href' and 'download' attributes 
    // of the <a> tag.
    console.log(`Downloading: ${this.download} from path: ${this.href}`);
});