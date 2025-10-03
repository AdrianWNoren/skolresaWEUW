
var key = "YUluZ1VpZ0l1QTM2VTZ1dUxncDZ4YmxUYWpZYToxeUt1ZUJtR0VhbGw5QWZBdUpkNjRDcEtPU3dh"

async function checkToken() {
    token = await localStorage.getItem("token") == null ? setToken() : JSON.parse(localStorage.getItem("token"));
    let timeLeft = new Date(token.time);
    console.log(timeLeft);
    x = (new Date() - timeLeft)/1000;
    console.log(x)
    if(x < token.expires_in ){
        console.log("fresh")
    }else{ 
        token = setToken();
    }
    return token;
    console.log("Checktoken");
}


async function setToken(){//SKULLE LIGGA PÅ EN SERVER!!!!
        let url = "https://ext-api.vasttrafik.se/token";
        let res = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "Authorization" :"Basic " + key
            },
            body: new URLSearchParams({
                grant_type: "client_credentials"
            })
        })
        data = await res.json();
        data.time = new Date();
        localStorage.setItem("token", JSON.stringify(data));
}