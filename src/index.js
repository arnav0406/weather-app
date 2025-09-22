document.querySelector("form").addEventListener("submit",e=>{
    e.preventDefault();
    const city=document.getElementById("location").value.toLowerCase();

fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=us&key=MT7QGECSX5PQ6D6ASUGNK27W6&contentType=json`)
.then(response => response.json())
.then(data => {
    let avgtemp=data.days[0].temp;
    let maxtemp=data.days[0].tempmax;
    let mintemp=data.days[0].tempmin;
    let cont=document.querySelector(".content");
    cont.innerHTML = `
    <p>The average temperature of ${city} is ${avgtemp} F</p>
    <p>The maximum temperature is ${maxtemp} F</p>
    <p>The minimum temperature is ${mintemp} F</p>
`;
})
.catch(error => {
  console.error(error);
});
})