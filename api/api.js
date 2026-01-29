const express = require('express');
const app = express();
const port = 4000;
const songs = [
    { id: 1, title: "No Turning Back II", artist: "Gaise Baba & Lawrence Oyor", link: "https://open.spotify.com/search/No%20Turning%20Back%20II%20Gaise%20Baba%20Lawrence%20Oyor" },
    { id: 2, title: "Favour", artist: "Lawrence Oyor", link: "https://open.spotify.com/search/Favour%20Lawrence%20Oyor" },
    { id: 3, title: "When You Say A Thing", artist: "Mercy Chinwo", link: "https://open.spotify.com/search/When%20You%20Say%20A%20Thing%20Mercy%20Chinwo" },
    { id: 4, title: "Excess Love", artist: "Mercy Chinwo", link: "https://open.spotify.com/search/Excess%20Love%20Mercy%20Chinwo" },
    { id: 5, title: "Way Maker", artist: "Sinach", link: "https://open.spotify.com/search/Way%20Maker%20Sinach" },
    { id: 6, title: "I Know Who I Am", artist: "Sinach", link: "https://open.spotify.com/search/I%20Know%20Who%20I%20Am%20Sinach" },
    { id: 7, title: "Kadosh", artist: "Joe Praize", link: "https://open.spotify.com/search/Kadosh%20Joe%20Praize" },
    { id: 8, title: "Great Are You Lord", artist: "All Sons & Daughters", link: "https://open.spotify.com/search/Great%20Are%20You%20Lord%20All%20Sons%20and%20Daughters" },
    { id: 9, title: "Goodness of God", artist: "Bethel Music & Jenn Johnson", link: "https://open.spotify.com/search/Goodness%20of%20God%20Bethel%20Music%20Jenn%20Johnson" },
    { id: 10, title: "Oceans (Where Feet May Fail)", artist: "Hillsong UNITED", link: "https://open.spotify.com/search/Oceans%20Hillsong%20UNITED" },
    { id: 11, title: "Promises", artist: "Maverick City Music", link: "https://open.spotify.com/search/Promises%20Maverick%20City%20Music" },
    { id: 12, title: "Jireh", artist: "Elevation Worship & Maverick City Music", link: "https://open.spotify.com/search/Jireh%20Elevation%20Worship%20Maverick%20City" },
    { id: 13, title: "I Thank God", artist: "Maverick City Music & UPPERROOM", link: "https://open.spotify.com/search/I%20Thank%20God%20Maverick%20City%20Music" },
    { id: 14, title: "Your Love", artist: "Moses Bliss ft. Chandler Moore", link: "https://open.spotify.com/search/Your%20Love%20Moses%20Bliss%20Chandler%20Moore" },
    { id: 15, title: "Everyday", artist: "Moses Bliss ft. Victor Thompson", link: "https://open.spotify.com/search/Everyday%20Moses%20Bliss%20Victor%20Thompson" },
    { id: 16, title: "Amen", artist: "Nathaniel Bassey", link: "https://open.spotify.com/search/Amen%20Nathaniel%20Bassey" },
    { id: 17, title: "Olowogbogboro", artist: "Nathaniel Bassey", link: "https://open.spotify.com/search/Olowogbogboro%20Nathaniel%20Bassey" },
    { id: 18, title: "Ekwueme", artist: "Prospa Ochimana ft. Osinachi", link: "https://open.spotify.com/search/Ekwueme%20Prospa%20Ochimana%20Osinachi" },
    { id: 19, title: "I Speak Jesus", artist: "Charity Gayle", link: "https://open.spotify.com/search/I%20Speak%20Jesus%20Charity%20Gayle" },
    { id: 20, title: "What A Beautiful Name", artist: "Hillsong Worship", link: "https://open.spotify.com/search/What%20A%20Beautiful%20Name%20Hillsong%20Worship" }
]





app.get('/songs', (req, res) => {
    res.send(songs)
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});