
import weather from "./weathercodes.js";
import images from "./images.js";

let currimg = document.getElementById('currentimg');

let currin = document.getElementById('currinput');

let button = document.getElementById('searchbutton');

let inputField = document.getElementById('seachfield');

let currlocation = document.getElementById('location');


 let currdate = document.getElementById('currdate')
 
 let currmonth = document.getElementById('currmonth')

 let curryear = document.getElementById('curryear')

 let currfullday = document.getElementById('currday')

 let currabstemp = document.getElementById('abstempvaluedata')

 let currabstempunit = document.getElementById('abstempvalueunit')

 let currapptemp = document.getElementById('apptempvaluedata')

 let currapptempunit = document.getElementById('apptempvalueunit')

 let currwind = document.getElementById('windspeedvaluedata')

 let currwindunit = document.getElementById('windspeedvalueunit')

 let currhum = document.getElementById('humidityvaluedata')

 let currhumunit = document.getElementById('humidityvalueunit')

 let currprep = document.getElementById('precitationvaluedata')

 let currprepunit = document.getElementById('precitationvalueunit')

 let currvis = document.getElementById('visibilityvaluedata')

 let currvisunit = document.getElementById('visibilityvalueunit')

 let currwinddir = document.getElementById('winddirectiionvaluedata')

 let currwinddirunit = document.getElementById('winddirectiionvalueunit')

 let currcloud = document.getElementById('cloudformvaluedata')

 let currcloudunit = document.getElementById('cloudformvalueunit')



let pastday = document.querySelectorAll(".pastday");

let arrday = Array.from(pastday);

let pastimg = document.querySelectorAll(".pastinfo");

let arrimg = Array.from(pastimg);

let futimg = document.querySelectorAll(".futureinfo");

let arrfutimg = Array.from(futimg);


let pastdate = document.querySelectorAll(".pasttime");

let arrdate = Array.from(pastdate)

let pastcurrtemp = document.querySelectorAll(".pastcurrtempvalue");

let arrcurrtemp = Array.from(pastcurrtemp)

let pastcurrtempunit1 = document.querySelectorAll(".pastcurrtempunit");

let arrcurrtempunit = Array.from(pastcurrtempunit1)

let pastapptemp1 = document.querySelectorAll(".pastapptempvalue");

let arrapptemp = Array.from(pastapptemp1)


let pastapptempunit1 = document.querySelectorAll(".pastapptempunit");

let arrapptempunit = Array.from(pastapptempunit1)

let pastwindspeed1 =document.querySelectorAll(".pastwindspeedvalue");

let arrwind = Array.from(pastwindspeed1)

let pastwindspeedunit1 = document.querySelectorAll('.pastwindspeedunit')

let arrwindunit = Array.from(pastwindspeedunit1);

let pastprep1 = document.querySelectorAll('.pastprepprovalue')

let arrprep = Array.from(pastprep1)

let pastprepunit1 = document.querySelectorAll('.pastprepprounit')

let arrprepunit = Array.from(pastprepunit1)





let futday = document.querySelectorAll(".futureday");

let arrfutday = Array.from(futday)

let futdate = document.querySelectorAll(".futuretime");

let futcurrtemp = document.querySelectorAll(".futurecurrtempvalue");

let futcurrtempunit1 = document.querySelectorAll(".futurecurrtempunit");

let futapptemp1 = document.querySelectorAll(".futureapptempvalue");

let futapptempunit1 = document.querySelectorAll(".futureapptempunit");

let futwindspeed1 =document.querySelectorAll(".futurewindspeedvalue");

let futwindspeedunit1 = document.querySelectorAll('.futurewindspeedunit')

let futprep1 = document.querySelectorAll('.futureprepprovalue')

let futprepunit1 = document.querySelectorAll('.futureprepprounit')




let inputText;

function searching(){

    inputText = inputField.value;

    currlocation.innerText = inputText;

    latandlang(inputText);

 }

button.addEventListener('click',searching)


async function latandlang (inputText) {

    try {

        let response1 = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${inputText}&count=1`)

        let data1 = await response1.json();

        let lat = data1.results[0].latitude;

        let lon = data1.results[0].longitude;
        

        currData(lat,lon) ;

        pastandfutData(lat,lon);
        
    } catch (error) {

        alert("Incorect spelling or api request denied")
        
        
    }

        
        
 }

 async function currData(lat,lon) {

    let response2 = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,precipitation_probability,visibility,wind_direction_10m,weather_code,cloud_cover_high`)

    let data2 = await response2.json();

    let code = data2.current.weather_code;

    let weatherType = weather[code];

    currin.innerText = weatherType;
    
    currimg.style.backgroundImage = `url("${images[weatherType]}")`;


    let date1 = new Date(data2.current.time);

    let day = date1.toLocaleDateString("en-US", {
    weekday: "long"
    });
    
    
    currfullday.innerText = day;

    currdate.innerText = date1.getDate();

    currmonth.innerText = date1.getMonth()+1;

    curryear.innerText = date1.getFullYear();
    

    currabstemp.innerText= data2.current.temperature_2m;

    currabstempunit.innerText= data2.current_units.temperature_2m;

    currapptemp.innerText = data2.current.apparent_temperature;

    currapptempunit.innerText= data2.current_units.apparent_temperature;

    currwind.innerText = data2.current.wind_speed_10m;

    currwindunit.innerText = data2.current_units.wind_speed_10m;

    currhum.innerText = data2.current.relative_humidity_2m;

    currhumunit.innerText = data2.current_units.relative_humidity_2m;

    currprep.innerText = data2.current.precipitation_probability;

    currprepunit.innerText = data2.current_units.precipitation_probability;

    currvis.innerText = data2.current.visibility;

    currvisunit.innerText = data2.current_units.visibility;

    currwinddir.innerText = data2.current.wind_direction_10m;

    currwinddirunit.innerText = data2.current_units.wind_direction_10m;

    currcloud.innerText = data2.current.cloud_cover_high;

    currcloudunit.innerText = data2.current_units.cloud_cover_high;

 }


 async function pastandfutData(lat,lon) {

    let response2 = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&past_days=7&daily=temperature_2m_mean,apparent_temperature_max,precipitation_sum,weather_code,wind_speed_10m_max&timezone=auto`)

    let data2 = await response2.json();

    let f=1;

    for (const key of arrimg) {

        let whcode = data2.daily.weather_code[f];

        let whtype = weather[whcode];

        console.log(whtype);
        
        key.style.backgroundImage = `url("${images[whtype]}")`;

        f++;
        
    }
    

    let n=1;
    
    for (const key of arrdate ) {

        key.innerText = data2.daily.time[n];

        let date2 = new Date(data2.daily.time[n])

        let day = date2.toLocaleDateString("en-US",{
            weekday:'long'
        });


        n++;
      
    }

    let i=0;

    for (const key of arrcurrtemp) {

        key.innerText = data2.daily.temperature_2m_mean[i];
        i++; 
        
    }

    for (const key of arrcurrtempunit) {

        key.innerText = data2.daily_units.temperature_2m_mean;
        
    }

    let j=0;

     for (const key of arrapptemp) {

        key.innerText = data2.daily.temperature_2m_mean[j];
        j++; 
        
    }

    for (const key of arrapptempunit) {

        key.innerText = data2.daily_units.apparent_temperature_max;
        
    }

    let k=0;

    for (const key of arrwind) {

        key.innerText = data2.daily.wind_speed_10m_max[k];
        k++; 
        
    }

     for (const key of arrwindunit) {

        key.innerText = data2.daily_units.wind_speed_10m_max;
        
    }

    let l=0;

    for (const key of arrprep) {

        key.innerText = data2.daily.precipitation_sum[l];
        l++; 
        
    }

    for (const key of arrprepunit) {

        key.innerText = data2.daily_units.precipitation_sum;
        
    }

    let v=8;

    for (const key of arrfutimg) {

        let whcode1 = data2.daily.weather_code[v];

        let whtype1 = weather[whcode1];
        key.style.backgroundImage = `url("${images[whtype1]}")`;

        v++;
        
    }

    let a =8;

    futdate.forEach((key)=>{

        key.innerText = data2.daily.time[a];
        a++;
    })

    let b=8;

    futcurrtemp.forEach((key)=>{

        key.innerText = data2.daily.temperature_2m_mean[b];
        b++;
    })

     futcurrtempunit1.forEach((key)=>{

        key.innerText = data2.daily_units.temperature_2m_mean;
    })

    let c=8;

    futapptemp1.forEach((key)=>{

        key.innerText = data2.daily.apparent_temperature_max[c];
        c++;
    })
    
    futapptempunit1.forEach((key)=>{

        key.innerText = data2.daily_units.temperature_2m_mean;
    })

    let d=8;

    futwindspeed1.forEach((key)=>{

        key.innerText = data2.daily.wind_speed_10m_max[d];
        d++;
    })

    futwindspeedunit1.forEach((key)=>{

        key.innerText = data2.daily_units.wind_speed_10m_max;
    })

    let e=8;

    futprep1.forEach((key)=>{

        key.innerText = data2.daily.precipitation_sum[e];
        e++;
    })

    
    futprepunit1.forEach((key)=>{

        key.innerText = data2.daily_units.precipitation_sum;
    })
 }




