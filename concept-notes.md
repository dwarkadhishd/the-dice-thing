1. querySelector():
- the querySelector will only give first matching elements.
- or you have to use specific id or class to use it.
- if there is another class called as same as the class you want to set then it will select first one.

```javascript
var image2 = document.querySelector(".img2");
```

2. querySelectorAll():
- the querySelectorAll() will select multiple elements 
- all the matching element like an list, array, a collection of elements.
- Use an index [ ] to access a particular element.
> Remember indexing starts from '0'  which is [0],[1],[2]....

```javascript
var image1 = document.querySelectorAll("img")[0];
or 
var image1 = document.querySelectorAll("img");
```