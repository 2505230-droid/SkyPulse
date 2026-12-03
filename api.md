 API KEYS FOR LATITUDE AND LONGITUDE -

 https://geocoding-api.open-meteo.com/v1/search?name=Kolkata&count=1

 any name can be put in place of kolkata


 API KEYS FOR OBTAINS WEATHER INPUT FOR CURRENT -

 https://api.open-meteo.com/v1/forecast?latitude=22.56263&longitude=88.36304&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,precipitation_probability,visibility,weather_code,wind_direction_10m,cloud_cover_high



 just replace the latitude and longitude from the above api



 Temperature (2 m)
Relative Humidity (2 m)
Dewpoint (2 m)
Apparent Temperature
Precipitation Probability
Precipitation (rain + showers + snow)
Rain
Showers
Snowfall
Snow Depth
Weather code
Sea Level Pressure
Surface Pressure
Cloud Cover Total
Cloud Cover Low
Cloud Cover Mid
Cloud Cover High
Visibility
Evapotranspiration
Reference Evapotranspiration (ET₀)
Vapour Pressure Deficit
Wind Speed (10 m)
Wind Speed (80 m)
Wind Speed (120 m)
Wind Speed (180 m)
Wind Direction (10 m)
Wind Direction (80 m)
Wind Direction (120 m)
Wind Direction (180 m)
Wind Gusts (10 m)
Temperature (80 m)
Temperature (120 m)  -> temperature_120m
Temperature (180 m)


we can add all these factors in the api key with a , and use _ in between spaces no capital letter and no bracket




API KEYS FOR OBTAINS WEATHER INPUT FOR PAST 7 DAYS AND NEXT 7 DAYS -

https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&past_days=7&daily=temperature_2m_mean,weather_code,apparent_temperature_max,precipitation_sum,wind_speed_10m_max&timezone=auto



Weather type	                Conditions
☀️ Sunny / Clear	 Cloud cover: 0–10%, precipitation: 0 mm
🌤️ Mostly Sunny	  Cloud cover: 11–25%, precipitation: 0 mm
⛅ Partly Cloudy  	Cloud cover: 26–50%, precipitation: 0 mm
🌥️ Mostly Cloudy	 Cloud cover: 51–85%, precipitation: 0 mm
☁️ Overcast	Cloud   cover: 86–100%, precipitation: 0 mm
🌦️ Drizzle	Light    precipitation, usually below 0.5 mm/h
🌧️ Light Rain	     Precipitation: 0.1–2.5 mm/h
🌧️ Moderate Rain	 Precipitation: 2.5–7.6 mm/h
⛈️ Heavy Rain	    Precipitation: above 7.6 mm/h
🌫️ Foggy	         Visibility: below 1,000 m
💨 Windy	        Wind speed: above 30 km/h
🌩️ Thunderstorm	 Thunderstorm detected by the weather API
  