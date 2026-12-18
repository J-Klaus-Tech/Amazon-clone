const xhr = new XMLHttpRequest();

//in order to wait for the response to come
xhr.addEventListener('load', () => {
  console.log(xhr.response);
});

//the message
xhr.open('GET', 'https://supersimplebackend.dev');
/*
OPEN(a, b)

open(a)-(what type of HTTP message to send )
    i;'GET'=> get some info from backend,
    2;'POST'=> ,
    3;'PUT'=> ,
    4;'DELETE'=> ,

//open(b)-(where to send HTTP message) 

  NB: URL > Uniform Resorce Locator(kind of an addrees but for the internet)
*/

//now sending the message
xhr.send();

