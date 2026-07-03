function showSongs(mood) {

const songs = {

happy: [
{
title:"Kala Chashma",
artist:"Amar Arshi, Badshah",
link:"https://www.youtube.com/results?search_query=Kala+Chashma"
},
{
title:"Gallan Goodiyan",
artist:"Farhan Akhtar",
link:"https://www.youtube.com/results?search_query=Gallan+Goodiyan"
},
{
title:"Badtameez Dil",
artist:"Arijit Singh",
link:"https://www.youtube.com/results?search_query=Badtameez+Dil"
}
],

sad: [
{
title:"Channa Mereya",
artist:"Arijit Singh",
link:"https://www.youtube.com/results?search_query=Channa+Mereya"
},
{
title:"Agar Tum Saath Ho",
artist:"Alka Yagnik, Arijit Singh",
link:"https://www.youtube.com/results?search_query=Agar+Tum+Saath+Ho"
},
{
title:"Phir Le Aaya Dil",
artist:"Arijit Singh",
link:"https://www.youtube.com/results?search_query=Phir+Le+Aaya+Dil"
}
],

chill: [
{
title:"Iktara",
artist:"Kavita Seth",
link:"https://www.youtube.com/results?search_query=Iktara"
},
{
title:"Hawayein",
artist:"Arijit Singh",
link:"https://www.youtube.com/results?search_query=Hawayein"
},
{
title:"Shayad",
artist:"Arijit Singh",
link:"https://www.youtube.com/results?search_query=Shayad"
}
],

workout: [
{
title:"Malhari",
artist:"Vishal Dadlani",
link:"https://www.youtube.com/results?search_query=Malhari"
},
{
title:"Zinda",
artist:"Siddharth Mahadevan",
link:"https://www.youtube.com/results?search_query=Zinda+Bhaag+Milkha+Bhaag"
},
{
title:"Sultan",
artist:"Sukhwinder Singh",
link:"https://www.youtube.com/results?search_query=Sultan+song"
}
],

romantic: [
{
title:"Kesariya",
artist:"Arijit Singh",
link:"https://www.youtube.com/results?search_query=Kesariya"
},
{
title:"Raataan Lambiyan",
artist:"Jubin Nautiyal",
link:"https://www.youtube.com/results?search_query=Raataan+Lambiyan"
},
{
title:"Tum Se Hi",
artist:"Mohit Chauhan",
link:"https://www.youtube.com/results?search_query=Tum+Se+Hi"
}
],

study: [
{
title:"Kabira",
artist:"Arijit Singh",
link:"https://www.youtube.com/results?search_query=Kabira"
},
{
title:"Iktara",
artist:"Kavita Seth",
link:"https://www.youtube.com/results?search_query=Iktara"
},
{
title:"Safarnama",
artist:"Lucky Ali",
link:"https://www.youtube.com/results?search_query=Safarnama"
}
]

};

let list = songs[mood];
let random = Math.floor(Math.random() * list.length);

document.getElementById("result").innerHTML = `
<h2>${list[random].title}</h2>
<p>🎤 ${list[random].artist}</p>

<a href="${list[random].link}" target="_blank">
<button>▶ Play on YouTube</button>
</a>
`;

}

function searchSong() {

let song = document.getElementById("searchBox").value;

if (song === "") {
alert("Please enter a song name.");
return;
}

window.open(
"https://www.youtube.com/results?search_query=" + encodeURIComponent(song),
"_blank"
);

}