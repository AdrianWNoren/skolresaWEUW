var token = "";
var schoolGID = "9021014004945000"; //Nordstan
var homeGID = "9021014002240000"; //Eriksbergstorget
const allStopUrl = "https://ext-api.vasttrafik.se/pr/v4/stop-areas"
var busColor = "";
var busName = "";
var travelTime = "";
var departureTime = "";
var timeNow;
var timeOfArrival;
let tempFromGid = "";
let tempToGid = "";

var stops = "";

async function findTravel(from, to){
    let url = "https://ext-api.vasttrafik.se/pr/v4/journeys?originGid=" + from + "&destinationGid=" + to;
    let res = await fetch(url, {
        headers: {
            "Content-Type": "application/json",
            "Authorization" :"Bearer " + token.access_token
        },
        method: "GET"
    })
    data = await res.json();
    getData(await data)
    return data;
}

async function findAll(){
    let res = await fetch(allStopUrl, {
        headers: {
            "Content-Type": "application/json",
            "Authorization" :"Bearer " + token.access_token
        },
        method: "GET"
    })
    all = await res.json();
    return all;
}

function closeModal(){
    var x = document.getElementById("modal");
    x.style.display = "none";

}


async function getData(data) {
    timeNow = new Date();
    if( data.results[1].isDeparted===false && data.results[1].tripLegs[0].isCancelled===false){

        busName = data.results[1].tripLegs[0].serviceJourney.line.shortName;
        busColor = data.results[1].tripLegs[0].serviceJourney.line.backgroundColor;
        travelTime = data.results[1].tripLegs[0].plannedDurationInMinutes;
        departureTime = data.results[1].tripLegs[0].plannedDepartureTime;
        timeOfArrival = data.results[1].tripLegs[0].estimatedArrivalTime;
        parsedTimeOfArrival = new Date(timeOfArrival);
        console.log(parsedTimeOfArrival.getHours());
;
        console.log(busName)
        console.log(busColor)
        console.log(timeOfArrival);
        console.log(travelTime)
        console.log(departureTime)
        document.getElementById("travelTime").innerText = travelTime + " minuter";
        document.getElementById("busLine").style.backgroundColor = busColor;
        document.getElementById("busNumber").innerText = busName;
        document.getElementById("timeTo").innerText = (Math.round((new Date(departureTime)-timeNow)/1000 / 60)) + " minuter";
        document.getElementById("arrivalTime").innerText = time_format(parsedTimeOfArrival);
        
        


    }
function time_format(d) {
    hours = format_two_digits(d.getHours());
    minutes = format_two_digits(d.getMinutes());
    seconds = format_two_digits(d.getSeconds());
    return hours + ":" + minutes;
}

function format_two_digits(n) {
    return n < 10 ? '0' + n : n;
}

}

function travelFromSchool(){
   var x = document.getElementById("modal");
    x.style.display = "block";
    findTravel(schoolGID, homeGID);
        console.log("fromSchool");

}
function travelFromHome(){
   var x = document.getElementById("modal");
    x.style.display = "block";
    console.log("FromHome");
    findTravel(homeGID, schoolGID);

}

document.addEventListener("DOMContentLoaded", async function(){
    //console.log(await findTravel(schoolGID, homeGID))
    document.getElementById("searchstationDiv").innerHTML = "";
    token = await checkToken();
    document.getElementById("inputFromStation").addEventListener("keydown", function(event){
    //let search = input.value;

    console.log(this.value);
    let narray = stops.filter((stop) => stop.name.toLowerCase().startsWith(this.value.toLowerCase()));
    console.log(narray); 
    if ( document.getElementById("inputFromStation").value.length >= 2){
            document.getElementById("searchstationDiv").innerHTML = "";

        
    narray.forEach(stop => {
        document.getElementById("searchstationDiv").style.display = "block";
        let p = document.createElement("p");
        p.textContent = stop.name;
        p.style.margin = "5px 0";
        p.style.cursor = "pointer";
        p.style.color = "white"
        
        document.getElementById("searchstationDiv").appendChild(p);
        console.log(stop.name);
        console.log(stop.gid);
        p.addEventListener("click", function(){
         tempFromGid = stop.gid;
         document.getElementById("searchstationDiv").style.display = "none";
         document.getElementById("inputFromStation").value = stop.name;

        })

    })


}

  })  

    //console.log(await findTravel(schoolGID, homeGID))
    document.getElementById("searchstationDiv").innerHTML = "";
    token = await checkToken();
    document.getElementById("inputToStation").addEventListener("keydown", function(event){
    //let search = input.value;

    console.log(this.value);
    let narray = stops.filter((stop) => stop.name.toLowerCase().startsWith(this.value.toLowerCase()));
    console.log(narray); 
    if ( document.getElementById("inputToStation").value.length >= 2){
            document.getElementById("searchstationDiv").innerHTML = "";

        
    narray.forEach(stop => {
        document.getElementById("searchstationDiv").style.display = "block";
        let p = document.createElement("p");
        p.textContent = stop.name;
        p.style.margin = "5px 0";
        p.style.cursor = "pointer";
        p.style.color = "white"
        
        document.getElementById("searchstationDiv").appendChild(p);
        console.log(stop.name);
        console.log(stop.gid);
        p.addEventListener("click", function(){
         tempToGid = stop.gid;
         document.getElementById("searchstationDiv").style.display = "none";
         document.getElementById("inputToStation").value = stop.name;

        })

    })


}

  })  

})
function setCustomStations() {
    if (tempFromGid && tempToGid) {
        findTravel(tempFromGid, tempToGid);
  var x = document.getElementById("modal");
    x.style.display = "block";
    console.log("openmodal");
    document.getElementById("searchstationDiv").innerHTML = "";
    document.getElementById("stationDiv").style.display = "none";

    } else {
        console.log("Please select both stations");
    }
}

function closeStation(){
    var x = document.getElementById("stationDiv");
    x.style.display = "none";
}
async function openStation(){
    stops = (stops == "") ? await findAll() : stops;
    console.log(stops);
    var x = document.getElementById("stationDiv");
    x.style.display = "flex"; 
}




//function stops(search){

   // foreach (search in stops){
     //   if (search = stops){
      //       return stationsFound;
     //       } 
     //   }
//}
//function setCustomStations(){
  //  var customFromName = document.getElementById("inputFromStation").innerText;
    //var customToName = document.getElementById("inputToStation").innerText;

//}









