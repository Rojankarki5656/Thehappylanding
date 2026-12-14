9// EDIT ME: everything below the address/map is SAMPLE content.
// Replace the menu, hours, phone and events with the real ones before going live.
export const site = {
  name: "The Happy Landing",
  tagline: "Pub and restaurant in Eglinton, Co. Londonderry",
  address: ["Main Street", "Eglinton", "Londonderry", "BT47 3PQ"],
  mapsLink: "https://maps.app.goo.gl/5dh675U8aZniR2sP7",
  mapEmbed: "https://www.google.com/maps?q=55.026919,-7.179978&z=16&output=embed",
  // Drop your photos in /public/photos and list them here (jpg, webp or png).
  photos: ["/photos/photo9.jpg","/photos/photo2.jpg","/photos/photo3.jpg","/photos/photo8.jpg","/photos/photo5.jpg","/photos/photo6.jpg"],
  phone: "", // e.g. "028 7123 4567"
  hours: [
    ["Monday to Thursday", "12pm to 11pm"],
    ["Friday and Saturday", "12pm to 1am"],
    ["Sunday", "12:30pm to 10pm"],
  ],
  menu: [
    { course: "To start", items: [
      ["Seafood chowder", "Soda bread, salted butter", "7.50"],
      ["Crispy chicken wings", "Hot sauce, blue cheese dip", "8.00"],
    ]},
    { course: "Mains", items: [
      ["Fish and chips", "Beer-battered haddock, mushy peas, tartare", "14.50"],
      ["The Landing burger", "Aged beef, cheddar, pickles, chips", "13.95"],
      ["Sunday roast", "Roast beef or turkey, all the trimmings", "15.00"],
    ]},
    { course: "To finish", items: [
      ["Sticky toffee pudding", "Butterscotch sauce, vanilla ice cream", "6.50"],
      ["Apple crumble", "Custard or cream", "6.00"],
    ]},
  ],
  events: [
    ["Fridays", "Live music from 9pm"],
    ["Saturdays", "Match days on the big screen"],
    ["Sundays", "Roast served from 12:30pm"],
  ],
};
