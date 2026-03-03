import LOGO from "../assets/Logo.jpeg";
import IMG_GUIDE from "../assets/hiking.jpg";
import IMG_TEMPLE from "../assets/temple.jpg";
import IMG_FAMILY_LAKE from "../assets/family_lake.jpg";
import IMG_FAMILY_TRACK from "../assets/family_track.jpg";
import IMG_MOUNTAIN from "../assets/mountain.jpg";
import IMF_TREK from "../assets/Treak.jpg";
import IMG_Coorg from "../assets/Coorg.jpg";

export {
  LOGO,
  IMG_GUIDE,
  IMG_TEMPLE,
  IMG_FAMILY_LAKE,
  IMG_FAMILY_TRACK,
  IMG_MOUNTAIN,
  IMF_TREK,
  IMG_Coorg
};

export const IMG_CANYON = IMF_TREK;

export const WA = "6361589164";
export const PHONES = ["63615 89164", "81055 48060", "91081 38389"];

export const PACKAGES = [
  { id:1, title:"Coorg Coffee Trail", cat:"Nature", dest:"Coorg, Karnataka", days:3, price:8500, badge:"Popular",
    img:IMG_Coorg,
    desc:"Lush coffee estates, misty hills and waterfalls in the Scotland of India.",
    itinerary:[
      {day:1,title:"Arrival & Abbey Falls",desc:"Check-in at resort, Abbey Falls, Raja's Seat sunset view."},
      {day:2,title:"Plantation Tour",desc:"Full-day coffee plantation walk, Nagarhole forest edge, Kodava dinner."},
      {day:3,title:"Dubare & Departure",desc:"Elephant interaction, river rafting, return journey."}
    ],
    inc:["AC Vehicle","2N Accommodation","Breakfast & Dinner","Guide","All Sightseeing"],
    exc:["Lunch","Personal expenses","Entry fees"]
  },
  { id:2, title:"Tirupati Temple Darshan", cat:"Temple", dest:"Tirupati, AP", days:2, price:6000, badge:"Bestseller",
    img:null,
    desc:"Sacred pilgrimage to Lord Venkateswara \u2014 the most visited temple on earth.",
    itinerary:[
      {day:1,title:"Departure & Check-in",desc:"Overnight journey, early morning arrival, dharamshala check-in."},
      {day:2,title:"Darshan & Return",desc:"VIP darshan, Padmavathi temple, departure by evening."}
    ],
    inc:["Bus Transport","1N Accommodation","Darshan Support","Driver & Fuel"],
    exc:["Special Darshan Tickets","Meals","Personal expenses"]
  },
  { id:3, title:"Goa Family Getaway", cat:"Family", dest:"Goa", days:4, price:14000, badge:"Family Pick",
    img:null,
    desc:"Sun, sand, spice markets and sunset cruises \u2014 perfect for the whole family.",
    itinerary:[
      {day:1,title:"Arrival North Goa",desc:"Check-in, Calangute & Baga beach evening stroll."},
      {day:2,title:"North Goa Sightseeing",desc:"Fort Aguada, Anjuna market, Mandovi sunset cruise."},
      {day:3,title:"South Goa",desc:"Palolem, Colva beach, Old Goa churches, spice plantation."},
      {day:4,title:"Departure",desc:"Morning leisure, souvenir shopping, departure."}
    ],
    inc:["Tempo Traveller","3N Hotel","Breakfast","Cruise Tickets","Guide"],
    exc:["Flights","Lunch & Dinner","Water Sports"]
  },
  { id:4, title:"Mysuru Heritage Circuit", cat:"Nature", dest:"Mysuru, Karnataka", days:2, price:4500, badge:"Day Trip",
    img:"https://images.unsplash.com/photo-1599661046289-e31897846e41?w=700&q=75",
    desc:"Royal palaces, silk bazaars, and the fragrant Chamundi Hills.",
    itinerary:[
      {day:1,title:"Palace & Markets",desc:"Mysore Palace light show, Devaraja market, Chamundi Hills."},
      {day:2,title:"Gardens & Return",desc:"KRS dam fountain, Ranganathittu bird sanctuary, return."}
    ],
    inc:["AC Car/Tempo","1N Accommodation","Driver","Fuel"],
    exc:["Entry Tickets","Meals","Personal Shopping"]
  },
  { id:5, title:"Shirdi Sai Baba Yatra", cat:"Temple", dest:"Shirdi, Maharashtra", days:5, price:9500, badge:"Devotional",
    img:null,
    desc:"A soul-stirring pilgrimage to the abode of Sai Baba with group darshan.",
    itinerary:[
      {day:1,title:"Departure",desc:"Board AC sleeper bus, overnight journey."},
      {day:2,title:"Arrive Shirdi",desc:"Check-in, evening aarti at Samadhi Mandir."},
      {day:3,title:"Full Darshan",desc:"Kakad aarti, museum, Dwarkamai, Chavadi tour."},
      {day:4,title:"Nashik Visit",desc:"Trimbakeshwar Jyotirlinga, Panchavati Rama Ghat."},
      {day:5,title:"Return",desc:"Morning departure, arrive by night."}
    ],
    inc:["AC Sleeper Bus","3N Hotel","Darshan Pass Support","Breakfast"],
    exc:["Airfare","Lunch/Dinner","Personal expenses"]
  },
  { id:6, title:"Chikmagalur Escape", cat:"Nature", dest:"Chikmagalur, Karnataka", days:3, price:7200, badge:"Trending",
    img:null,
    desc:"Misty peaks, coffee aromas and cascading waterfalls at monsoon best.",
    itinerary:[
      {day:1,title:"Mullayanagiri",desc:"Highest peak in Karnataka, cloud walk, resort check-in."},
      {day:2,title:"Waterfalls Trail",desc:"Hebbe Falls trek, Baba Budangiri dargah, coffee estate."},
      {day:3,title:"Kemmanagundi",desc:"Z-point viewpoint, Raj Bhavan gardens, return."}
    ],
    inc:["Tempo Traveller","2N Resort","All Meals","Trekking Guide"],
    exc:["Personal expenses","Extra activities"]
  }
];

export const CATS = [
  {label:"Temple Tours", img:null, desc:"Sacred pilgrimages across India"},
  {label:"Nature Trips", img:null, desc:"Hills, waterfalls & wildlife"},
  {label:"Family Packages", img:null, desc:"Safe, fun & memorable"},
  {label:"Group Tours", img:null, desc:"Cars to full AC buses"},
];

export const TESTIMONIALS = [
  {name:"Ramesh Patil",city:"Hubli",rating:5,text:"Hari Tours made our Tirupati trip absolutely hassle-free. The vehicle was spotless and driver very helpful. Will book again!",ini:"RP",col:"#1e40af"},
  {name:"Savitha Kulkarni",city:"Belagavi",rating:5,text:"Went to Coorg with family \u2014 everything from hotel to sightseeing was perfectly organized. Kids loved it!",ini:"SK",col:"#065f46"},
  {name:"Mahesh Gowda",city:"Mysuru",rating:5,text:"Very professional service. Our Shirdi yatra group of 40 was managed excellently. Highly recommended!",ini:"MG",col:"#92400e"},
  {name:"Priya Naik",city:"Dharwad",rating:4,text:"Goa package was great value. Good vehicles, timely departures, and a knowledgeable driver who knew all the best spots.",ini:"PN",col:"#7c3aed"}
];

export const C = {
  blue:"#1e3a8a", blueMid:"#2563eb", blueLight:"#eff6ff",
  gold:"#f59e0b", orange:"#f97316", green:"#25d366",
  dark:"#0a0f1e", textDark:"#0f172a", textMid:"#374151",
  textLight:"#6b7280", border:"#e5e7eb", bg:"#f8fafc"
};

